import { IEvents, ProductItem } from "../../types"
import { ensureElement } from "../../utils/utils"
import { Component } from "../base/Component"


export class PageView extends Component<ProductItem>{
    protected _pageWrapper:HTMLElement
    protected _headerBasket:HTMLButtonElement
    protected _headerBasketCounter:HTMLElement
    protected _catalog:HTMLElement

    constructor(container:HTMLElement, eventEmiter:IEvents){
        super(container)
        this._pageWrapper = ensureElement<HTMLElement>('.page__wrapper')
        this._headerBasket = ensureElement<HTMLButtonElement>('.header__basket')
        this._headerBasketCounter = ensureElement<HTMLElement>('.header__basket-counter')
        this._catalog = ensureElement<HTMLElement>('.gallery')
    }

    set catalog(items: HTMLElement[]){}
    set headerBasketCounter(count:number){}
}