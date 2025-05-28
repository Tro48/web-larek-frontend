import { IEvents, ProductItem } from "../../types"
import { ensureElement } from "../../utils/utils"
import { Component } from "../base/Component"

const categoryes =  new Map([
	['хард-скил', 'hard'],
	['дополнительное', 'additional'],
    ['софт-скил', 'soft'],
	['кнопка', 'button'],
    ['другое', 'other'],
]);

export class CardView extends Component<ProductItem>{
    private _cardCategory:HTMLElement
    private _cardTitle:HTMLElement
    private _cardDescription?: HTMLElement
    private _cardImg:HTMLImageElement
    private _cardPrice:HTMLElement
    
    constructor(container:HTMLElement, eventEmiter:IEvents){
        super(container)
        this._cardCategory = container.querySelector('.card__category')
        this._cardTitle = ensureElement<HTMLElement>('.card__title', container)
        this._cardDescription = container.querySelector('.card__text')
        this._cardImg = container.querySelector('.card__image')
        this._cardPrice = ensureElement<HTMLElement>('.card__price', container)

        container.addEventListener('click',()=> eventEmiter.emit(`catalog:click`, container))
    }

    set image(src:string){
        this.setImage(this._cardImg, src, this.title)
    }
    set title(title:string){
        this.setText(this._cardTitle, title)
    }
    set category(category:string){
        this.setText(this._cardCategory, category)
        this.toggleClass(this._cardCategory,`card__category_${categoryes.get(category)}`)
    }
    set price(price:number|null){
        if(price === null){
            this.setText(this._cardPrice, `Бесценно`)
        }else{
            this.setText(this._cardPrice, `${price} синапсов`)
        }
    }
    set description(description:string){
        this.setText(this._cardDescription, description)
    }
}
