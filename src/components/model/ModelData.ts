import {IEvents, IModelData, Order, ProductItem, BasketData, ProductItemInBasket} from '../../types/index'
import { Model } from '../base/Model'

export class ModelData extends Model<IModelData>{
    private _productsList: ProductItem[]
    private _order: Order
    private _basket: BasketData

    constructor(data:Partial<IModelData>,eventEmitter:IEvents){
        super(data,eventEmitter)
    }

    set productsList(products:ProductItem[]){}
    get productsList():ProductItem[]{return}
    set order(order:Order){}
    get order():Order & BasketData{return}
    set basket(product:ProductItemInBasket){}
    get basket():BasketData{return}
    getProduct(id:string):ProductItem{return}
    removeProductInBasket(id:string):void{}
    setPaymentData(payment:string, address: string):void{}
    setOrderFormData(email:string, phone:string):void{}
    validPaymentForm():boolean{return}
    validOrderForm():boolean{return}
    clearOrder():void{}
    calculateTotal():number{return}
}