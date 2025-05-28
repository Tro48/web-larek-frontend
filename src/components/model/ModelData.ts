import {IEvents, IModelData, Order, ProductItem, BasketData, ProductItemInBasket} from '../../types/index'
import { Model } from '../base/Model'

export class ModelData extends Model<IModelData>{
    private _productsList: ProductItem[]
    private _order: Order
    private _basket: BasketData

    constructor(data:Partial<IModelData>,eventEmitter:IEvents){
        super(data,eventEmitter)
        this._basket = {
            items: [],
            total: 0
        }
    }

    set productsList(products:ProductItem[]){
        this._productsList = products;
        this.emitChanges(`catalog:changed`, this._productsList);
    }
    get productsList():ProductItem[]{
        return this._productsList
    }
    set order(order:Order){}
    get order():Order & BasketData{return}
    get basket():BasketData{return this._basket}
    getProduct(id:string):ProductItem{return}
    removeProductInBasket(id:string):void{}
    setPaymentData(payment:string, address: string):void{}
    setOrderFormData(email:string, phone:string):void{}
    validPaymentForm():boolean{return}
    validOrderForm():boolean{return}
    clearOrder():void{}
    calculateTotal():number{return}
}