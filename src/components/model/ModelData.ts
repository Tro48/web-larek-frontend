import {IEvents, IModelData, Order, ProductItem, BasketData, ValidateError, DataInput} from '../../types/index'
import { Model } from '../base/Model'

export class ModelData extends Model<IModelData>{
    private _productsList: Map<string, ProductItem>
    private _order: Order
    private _basket: BasketData

    constructor(data:Partial<IModelData>,eventEmitter:IEvents){
        super(data,eventEmitter)
        this.clearOrder()
    }

    set productsList(products:ProductItem[]){
        this._productsList = new Map(products.map((product)=>[product.id, product]))
        this.emitChanges(`catalog:changed`, this._productsList.values())
    }
    get productsList():ProductItem[]{
        return Array.from(this._productsList.values())
    }
    get order():Order{return this._order}
    get basket():BasketData{return this._basket}
    setProductInBasket(product:ProductItem):void{
        this._basket.items.push(product.id)
        this._basket.total = this._basket.total + product.price
        this.addBasketInOrder(this._basket.items)
    }
    addBasketInOrder(ids:string[]):void{
        this._order.items = this._basket.items
        this._order.total = this._basket.total
        this.emitChanges(`basket:changed`, ids.map((id)=>{return this._productsList.get(id)}))
    }
    removeProductInBasket(product:ProductItem):void{
        this._basket.items = this._basket.items.filter((id)=>{ return id !== product.id})
        this._basket.total -= product.price
        this.addBasketInOrder(this._basket.items)
    }
    getValidateProductInBasket(id:string):boolean{
        const result = this._basket.items.filter((basketItemId)=>{ return basketItemId === id})
        return result.length? true : false
    }
    setOrder(data:DataInput){
        this._order[data.field] = data.value
        this.emitChanges('order:changed')
    }
    validateOrder():ValidateError{
        const error:ValidateError = {
        email: this._order.email? '' : 'Не указан Email.',
        phone: this._order.phone? '' : 'Не указан телефон.',
        address: this._order.address? '' : 'Не указан адрес доставки.',
        payment: this._order.payment? '' : 'Не выбран способ оплаты.'
        }
        return error
    }
    clearOrder():void{
        this._basket = {
            items: [],
            total: 0
        }
        this._order = {...this._basket, ...{
            email: '',
            phone: '',
            address: '',
            payment: '',
        }}
    }
}