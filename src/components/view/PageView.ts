import { IEvents, ProductItem } from "../../types"
import { ensureElement } from "../../utils/utils"
import { Component } from "../base/Component"


export class PageView extends Component<ProductItem>{
    private _pageWrapper:HTMLElement
    private _headerBasket:HTMLButtonElement
    private _headerBasketCounter:HTMLElement
    private _catalog:HTMLElement

    constructor(container:HTMLElement, eventEmiter:IEvents){
        super(container)
        this._pageWrapper = ensureElement<HTMLElement>('.page__wrapper')
        this._headerBasket = ensureElement<HTMLButtonElement>('.header__basket')
        this._headerBasketCounter = ensureElement<HTMLElement>('.header__basket-counter')
        this._catalog = ensureElement<HTMLElement>('.gallery')

        this._headerBasket.addEventListener('click', ()=>{eventEmiter.emit(`basket:click`)})
    }

    set catalog(items: HTMLElement[]){
        this._catalog.replaceChildren(...items)
    }
    set headerBasketCounter(count:number){
        this.setText(this._headerBasketCounter, count)
    }
    set pageLock(lock:boolean){
        if(lock){
            this.toggleClass(this._pageWrapper, 'page__wrapper_locked', true)
        }else{
            this.toggleClass(this._pageWrapper, 'page__wrapper_locked', false)
        }
    }
}