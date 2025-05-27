import { IEvents, ProductItem } from "../../types"
import { ensureElement } from "../../utils/utils"
import { Component } from "../base/Component"


export class CardView extends Component<ProductItem>{
    protected _cardCategory:HTMLElement
    protected _cardTitle:HTMLElement
    protected _cardDescription?: HTMLElement
    protected _cardImg:HTMLImageElement
    protected _cardPrice:HTMLElement
    
    constructor(container:HTMLElement, eventEmiter:IEvents){
        super(container)
        this._cardCategory = ensureElement<HTMLElement>('.card__category')
        this._cardTitle = ensureElement<HTMLElement>('.card__title')
        this._cardDescription = ensureElement<HTMLElement>('.card__text')
        this._cardImg = ensureElement<HTMLImageElement>('.card__image')
        this._cardPrice = ensureElement<HTMLElement>('.card__price')
    }

    set cardImg(src:string){}
    set cardTitle(title:string){}
    set cardCategory(category:string){}
    set cardPrice(price:number|null){}
    set cardDescription(description:string){}
}
