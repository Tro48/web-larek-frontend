import {IEvents, IModelData, Order, ProductItem, BasketData, ProductItemInBasket, validResult, contactsValid, orderValid, errorMessage} from '../../types/index'
import { Model } from '../base/Model'

export class ModelData extends Model<IModelData>{
    private _productsList: Map<string, ProductItem>
    private _order: Order
    private _basket: BasketData
    private _validResult:validResult

    constructor(data:Partial<IModelData>,eventEmitter:IEvents){
        super(data,eventEmitter)
        this.clearOrder()
        this._validResult = {
            orderValid: {
                validResult: false
            },
            contactsValid: {
                validResult: false
            }
        }
    }

    set productsList(products:ProductItem[]){
        this._productsList = new Map(products.map((product)=>[product.id, product]))
        this.emitChanges(`catalog:changed`, this._productsList.values())
    }
    get productsList():ProductItem[]{
        return Array.from(this._productsList.values())
    }
    set addrres(addrres:string){
        this._order.address = addrres
        this.changedData('addrres')
    }
    set paymentType(paymentType:string){
        this._order.payment = paymentType
        this.changedData('paymentType')
    }
    set email(email:string){
        this._order.email = email
        this.changedData('email')
    }
    set phone(phone:string){
        this._order.phone = phone
        this.changedData('phone')
    }
    get order():Order{return this._order}
    get basket():BasketData{return this._basket}
    setProductInBasket(product:ProductItem){
        this._basket.items.push(product.id)
        this._basket.total = this._basket.total + product.price
        this.getProductItemInBasket(this._basket.items)
    }
    getProductItemInBasket(ids:string[]){
        this.setBasketInOrder()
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
    private setBasketInOrder(){
        this._order.items = this._basket.items
        this._order.total = this._basket.total
    }

    private getValidResult(validResult:validResult):validResult{
        if(!this._order.address){
            validResult.orderValid.addrresErrorMessage = 'Не указан адрес доставки!'
            validResult.orderValid.validResult = false
        }else if(!this._order.payment.length){
            validResult.orderValid.paymentErrorMessare = 'Не выбран способ оплаты!'
            validResult.orderValid.validResult = false
        }else{
            validResult.orderValid.addrresErrorMessage = ''
            validResult.orderValid.paymentErrorMessare = ''
            validResult.orderValid.validResult = true
        }

        if(!this._order.email){
            validResult.contactsValid.emailErrorMessage = 'Не указан Email!'
            validResult.contactsValid.validResult = false
        }else if(!this._order.phone){
            validResult.contactsValid.phoneErrorMessare = 'Не указан телефон!'
            validResult.contactsValid.validResult = false
        }else{
            validResult.contactsValid.emailErrorMessage = ''
            validResult.contactsValid.phoneErrorMessare = ''
            validResult.contactsValid.validResult = true
        }
        return validResult
    }
    validForm():validResult{
        this._validResult = this.getValidResult(this._validResult)
        return this._validResult
    }
    private changedData(input:string):void{
        this.emitChanges('input:changed', {valid:this.validForm(), input})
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