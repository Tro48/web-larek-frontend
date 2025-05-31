import { IEvents, Order } from '../../types';
import { createElement, ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';

export class BasketView extends Component<Order> {
	protected _productList: HTMLElement
	protected _basketTotalPrice: HTMLElement
	protected _basketBtn: HTMLButtonElement

	constructor(container: HTMLElement, eventEmiter: IEvents) {
		super(container);
		this._productList = ensureElement<HTMLButtonElement>('.basket__list', container)
		this.productList = []
		this._basketTotalPrice = ensureElement<HTMLElement>('.basket__price',container)
		this._basketBtn = ensureElement<HTMLButtonElement>('.basket__button', container)
		this.setDisabled(this._basketBtn, true)
		this._basketBtn.addEventListener('click', ()=>{eventEmiter.emit(`basketSubmit:click`)})
		}
    set basketPrice(total: number) {
		this.setText(this._basketTotalPrice, `${total} синапсов`)
	}
	set productList(items: HTMLElement[]) {
		if(items.length){
			this._productList.replaceChildren(...items)
			this.setDisabled(this._basketBtn, false)
		}else{
			this._productList.replaceChildren(createElement('p', {textContent: 'корзина пуста'}))
			this.setDisabled(this._basketBtn, true)
		}
	}
}