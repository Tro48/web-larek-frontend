import './scss/styles.scss';
import { API_URL } from './utils/constants';
import { ModelData } from './components/model/ModelData';
import { ApiProducts } from './components/model/ApiProducts';
import { EventEmitter } from './components/base/events';
import { CardView } from './components/view/CardView';
import { ProductItem } from './types';
import { cloneTemplate, ensureElement } from './utils/utils';
import { PageView } from './components/view/PageView';
import { Modal } from './components/view/Modal';
import { BasketView } from './components/view/BasketView';

const page = ensureElement<HTMLElement>('.page');
const cardTemplate = ensureElement<HTMLTemplateElement>('#card-catalog');
const modalContainer = ensureElement<HTMLElement>('#modal-container');
const basketTemplate = ensureElement<HTMLTemplateElement>('#basket');

const eventEmitter = new EventEmitter();
const apiData = new ApiProducts(API_URL);
const modelData = new ModelData({}, eventEmitter);
const pageView = new PageView(page, eventEmitter);
const modal = new Modal(modalContainer, eventEmitter);
const basket = new BasketView(cloneTemplate(basketTemplate), eventEmitter);


apiData.getListProducts()
.then((res) => {modelData.productsList = res})
.catch((err)=>{console.error(err)})

eventEmitter.on<ProductItem[]>(`catalog:changed`, (products)=>{
    const cards = products.map((item)=>{
        const card = new CardView(cloneTemplate(cardTemplate), eventEmitter)
        return card.render(item)
    })
    pageView.catalog = cards
    pageView.headerBasketCounter = modelData.basket.items.length
})

eventEmitter.on(`basket:click`, ()=> modal.render({content: basket.render()}))
// eventEmitter.on(`catalog:click`, ()=> basket.render(modelData.order))