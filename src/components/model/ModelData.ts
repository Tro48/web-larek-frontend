import {IEvents, IModelData, Order, ProductItem} from '../../types/index'
import { Model } from '../base/Model'

export class ModelData extends Model<IModelData>{
    protected _productsList: ProductItem[]
    protected _order: Order

    constructor(data:Partial<IModelData>,eventEmitter:IEvents){
        super(data,eventEmitter)
    }

    set productsList(products:ProductItem[]){}
    get productsList():ProductItem[]{return}
    set order(order:Order){}
    get order():Order{return}
    getProduct(id:string):ProductItem{return}
    removeProductInBasket(id:string):void{}
    setPaymentData(payment:string, address: string):void{}
    setOrderFormData(email:string, phone:string):void{}
    validPaymentForm():boolean{return}
    validOrderForm():boolean{return}
    clearOrder():void{}
    calculateTotal():number{return}
}