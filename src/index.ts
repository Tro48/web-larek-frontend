import './scss/styles.scss';
import { API_URL } from './utils/constants';
import { ModelData } from './components/model/ModelData';
import { ApiProducts } from './components/model/ApiProducts';
import { EventEmitter } from './components/base/events';
import { CardView } from './components/view/CardView';
import { InputChangeResuld, ProductItem, ResponseError, ValidData} from './types';
import { cloneTemplate, ensureElement } from './utils/utils';
import { PageView } from './components/view/PageView';
import { Modal } from './components/view/Modal';
import { BasketView } from './components/view/BasketView';
import { OrderView } from './components/view/OrderView';
import { SuccessView } from './components/view/SuccessView';

const page = ensureElement<HTMLElement>('.page');
const cardTemplate = ensureElement<HTMLTemplateElement>('#card-catalog');
const cardPreviewTemplate = ensureElement<HTMLTemplateElement>('#card-preview');
const cardBasket = ensureElement<HTMLTemplateElement>('#card-basket');
const modalContainer = ensureElement<HTMLElement>('#modal-container');
const basketTemplate = ensureElement<HTMLTemplateElement>('#basket');
const orderTemplate = ensureElement<HTMLTemplateElement>('#order');
const contactsTemplate = ensureElement<HTMLTemplateElement>('#contacts');
const successTemplate = ensureElement<HTMLTemplateElement>('#success');

const eventEmitter = new EventEmitter();
const apiData = new ApiProducts(API_URL);
const modelData = new ModelData({}, eventEmitter);
const pageView = new PageView(page, eventEmitter);
const modal = new Modal(modalContainer, eventEmitter);
const basket = new BasketView(cloneTemplate(basketTemplate), eventEmitter);
const order = new OrderView(cloneTemplate(orderTemplate),eventEmitter);
const contacts = new OrderView(cloneTemplate(contactsTemplate), eventEmitter);
const success = new SuccessView(cloneTemplate(successTemplate), {
    onClick: ()=>{eventEmitter.emit(`success:close`)}});

const toggleCardButtonText = (productData:ProductItem, buttonText:string):void =>{
    const card = new CardView(cloneTemplate(cardPreviewTemplate), {
        onClick: ()=>{eventEmitter.emit(`cardButton:click`, productData)}});
    card.buttonText = buttonText
    modal.render({content: card.render({...productData})})
}

apiData.getListProducts()
.then((res) => {modelData.productsList = res})
.catch((err)=>{console.error(err)})

eventEmitter.on<ProductItem[]>(`catalog:changed`, (products)=>{
    const cards = products.map((item)=>{
        const card = new CardView(cloneTemplate(cardTemplate), {
            onClick: ()=>{eventEmitter.emit(`catalog:click`, item)}
        })
        return card.render(item)
    })
    pageView.catalog = cards
    pageView.headerBasketCounter = modelData.basket.items.length
})

eventEmitter.on(`basket:click`, ()=> modal.render({content: basket.render()}))

eventEmitter.on<ProductItem>(`catalog:click`, (productData)=> {
    const card = new CardView(cloneTemplate(cardPreviewTemplate), {
        onClick: ()=>{eventEmitter.emit(`cardButton:click`, productData)}})
    if(!productData.price){
        card.buttonDisabled = true
    }
    if(modelData.getValidateProductInBasket(productData.id)){
        card.buttonText = 'Удалить из корзины'
    }else{
        card.buttonText = 'В корзину'
    }
    modal.render({content: card.render({...productData})})
})

eventEmitter.on<ProductItem>(`cardButton:click`, (productData)=>{
    if(modelData.basket.items.length){
        if(!modelData.getValidateProductInBasket(productData.id)){
            modelData.setProductInBasket(productData)
            eventEmitter.emit('cardButton:textRemove', productData)
        }else{
            modelData.removeProductInBasket(productData)
            eventEmitter.emit('cardButton:textAdd', productData)
        }
    }else{
        modelData.setProductInBasket(productData)
        eventEmitter.emit('cardButton:textRemove', productData)
    }
})

eventEmitter.on<ProductItem>('cardButton:textRemove',(productData)=>{
    toggleCardButtonText(productData, 'Удалить из корзины')
})

eventEmitter.on<ProductItem>('cardButton:textAdd',(productData)=>{
    toggleCardButtonText(productData, 'В корзину')
})

eventEmitter.on<ProductItem[]>(`basket:changed`, (productList)=>{
    basket.productList = productList.map((productItem, index)=>{
        const card = new CardView(cloneTemplate(cardBasket),{
            onClick: ()=>{eventEmitter.emit(`card:delete`, productItem)}})
        card.toggleItemInBasket = ++index
        return card.render(productItem)
    })
    basket.basketPrice = modelData.basket.total
    pageView.headerBasketCounter = modelData.basket.items.length
})

eventEmitter.on<ProductItem>(`card:delete`,(productData)=>{
    modelData.removeProductInBasket(productData)
})

eventEmitter.on('modal:open', ()=>{pageView.pageLock = true})
eventEmitter.on('modal:close', ()=>{pageView.pageLock = false})

eventEmitter.on(`basketSubmit:click`, ()=>{
    const orderData = {
        address: modelData.order.address,
        valid: modelData.validForm().orderValid.validResult,
        errors: ''
    }
    modal.render({content: order.render(orderData)})
})

eventEmitter.on('order:submit',()=>{
    const contactsData = {
        email: modelData.order.email,
        phone: modelData.order.phone,
        valid: modelData.validForm().contactsValid.validResult,
        errors: ''
    }
    modal.render({content: contacts.render(contactsData)})
})

eventEmitter.on('orderTypePyment:changed', (paymentObj)=>{
    modelData.paymentType = Object.values(paymentObj)[0]
})

eventEmitter.on<InputChangeResuld>(/^(order|contacts).*change$/,(data)=>{
    if(data.field === 'address'){
        modelData.addrres = data.value
    }else if(data.field === 'phone'){
        modelData.phone = data.value
    }else if(data.field === 'email'){
        modelData.email = data.value
    }
})

eventEmitter.on<ValidData>('input:changed', (validData)=>{
    if(validData.input === 'paymentType' || validData.input === 'addrres'){
        if(!validData.valid.orderValid.validResult){
            Object.values(validData.valid.orderValid).forEach((validItem)=>{
                if(typeof validItem === 'string' && validItem.length){
                    modal.render({content: order.render({valid: validData.valid.orderValid.validResult,
                        errors: validItem
                    })})
                }
            })
        }else{
            modal.render({content: order.render({valid: validData.valid.orderValid.validResult,
                errors: ''
            })})
        }
        
    }else if(validData.input === 'email' || validData.input === 'phone'){
        if(!validData.valid.contactsValid.validResult){
            Object.values(validData.valid.contactsValid).forEach((validItem)=>{
                if(typeof validItem === 'string' && validItem.length){
                    modal.render({content: contacts.render({valid: validData.valid.contactsValid.validResult,
                        errors: validItem
                    })})
                }
            })
        }else{
            modal.render({content: contacts.render({valid: validData.valid.contactsValid.validResult,
                errors: ''
            })})
        }
    }
})

eventEmitter.on('contacts:submit',()=>{
    apiData.postOrder(modelData.order).then((res)=>{
        if(res){
            success.total = res.total
            modal.render({content: success.render()})
            modelData.clearOrder()
            order.activeBtnDisabled('cash')
            order.activeBtnDisabled('online')
            modelData.addBasketInOrder(modelData.basket.items)
        }
    }).catch((err:ResponseError)=>{
        console.error('Ошибка оплаты заказа' + err)
    })
})

eventEmitter.on('success:close',()=>{
    modal.close()
})
