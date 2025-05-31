import {IEvents, IModelData, Order, ProductItem, BasketData, ProductItemInBasket} from '../../types/index'
import { Model } from '../base/Model'

export class ModelData extends Model<IModelData>{
    private _productsList: Map<string, ProductItem>
    private _order: Order
    private _basket: BasketData

    constructor(data:Partial<IModelData>,eventEmitter:IEvents){
        super(data,eventEmitter)
        this._basket = {
            items: [],
            total: 0
        }
        this._order = {...this._basket, ...{
            email: '',
            phone: '',
            address: '',
            payment: ''
        }}
    }

    set productsList(products:ProductItem[]){
        this._productsList = new Map(products.map((product)=>[product.id, product]))
        this.emitChanges(`catalog:changed`, this._productsList.values())
    }
    get productsList():ProductItem[]{
        return Array.from(this._productsList.values())
    }
    set order(order:Order){}
    get order():Order{return this._order}
    get basket():BasketData{return this._basket}
    setProductInBasket(product:ProductItem){
        this._basket.items.push(product.id)
        this._basket.total = this._basket.total + product.price
        this.getProductItemInBasket(this._basket.items)
    }
    getProductItemInBasket(ids:string[]){
        this.emitChanges(`basket:changed`, ids.map((id)=>{return this._productsList.get(id)}))
    }
    removeProductInBasket(product:ProductItem):void{
        this._basket.items = this._basket.items.filter((id)=>{ return id !== product.id})
        this._basket.total -= product.price
        this.getProductItemInBasket(this._basket.items)
    }
    getValidateProductInBasket(id:string):boolean{
        const result = this._basket.items.filter((basketid)=>{ return basketid === id})
        return result.length? true : false
    }
    setPaymentData(payment:string, address: string):void{}
    setOrderFormData(email:string, phone:string):void{}
    validPaymentForm():boolean{return}
    validOrderForm():boolean{return}
    clearOrder():void{}
    calculateTotal():number{return}
}