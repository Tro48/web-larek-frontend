import { Action, IEvents, ProductItem } from "../../types"
import { ensureElement } from "../../utils/utils"
import { Component } from "../base/Component"

const categoryes =  new Map([
	['хард-скил', 'hard'],
	['дополнительное', 'additional'],
    ['софт-скил', 'soft'],
	['кнопка', 'button'],
    ['другое', 'other'],
])

export class CardView extends Component<ProductItem>{
    private _cardCategory?:HTMLElement
    private _cardTitle:HTMLElement
    private _cardDescription?: HTMLElement
    private _cardImg?:HTMLImageElement
    private _cardPrice:HTMLElement
    private _cardButton?:HTMLButtonElement
    private _cardIndexInBasket?:HTMLElement
    
    constructor(container:HTMLElement, action?:Action){
        super(container)
        this._cardTitle = ensureElement<HTMLElement>('.card__title', container)
        this._cardPrice = ensureElement<HTMLElement>('.card__price', container)
        this._cardCategory = container.querySelector('.card__category')
        this._cardDescription = container.querySelector('.card__text')
        this._cardImg = container.querySelector('.card__image')
        this._cardButton = container.querySelector('.card__button')
        this._cardIndexInBasket = container.querySelector('.basket__item-index')
        if(action.onClick){
            if(this._cardButton){
                this._cardButton.addEventListener('click', action.onClick)
            }else{
                container.addEventListener('click', action.onClick)
            }
        }
    }

    set image(src:string){
        if(this._cardImg){
            this.setImage(this._cardImg, src, this.title)
        }
    }
    set title(title:string){
        this.setText(this._cardTitle, title)
    }
    set category(category:string){
        if(!this._cardCategory){
            return
        }else{
            this.setText(this._cardCategory, category)
            this.toggleClass(this._cardCategory,`card__category_${categoryes.get(category)}`)
        }
    }
    set price(price:number|null){
        if(price === null){
            this.setText(this._cardPrice, `Бесценно`)
        }else{
            this.setText(this._cardPrice, `${price} синапсов`)
        }
    }
    set description(description:string){
        if(this._cardDescription){
            this.setText(this._cardDescription, description)
        }
    }

    set toggleItemInBasket(index:number){
        this.setText(this._cardIndexInBasket, index)
    }

    set buttonText(text:string){
        this.setText(this._cardButton, text)
    }

    set buttonDisabled(check:boolean){
        this.setDisabled(this._cardButton, check)
    }
}
