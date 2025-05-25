import { IEvents, Order } from '../../types';
import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';

export class BasketView extends Component<Order> {
	protected _productList: HTMLElement
	protected _basketTotalPrice: HTMLElement
	protected _basketBtn: HTMLButtonElement

	constructor(container: HTMLElement, eventEmiter: IEvents) {
		super(container);
		this._productList = ensureElement<HTMLElement>('.basket__list')
		this._basketTotalPrice = ensureElement<HTMLElement>('.basket__price')
		this._basketBtn = ensureElement<HTMLButtonElement>('.basket__button')
		}
    set basketPrice(total: number) {}
	set basketList(items: HTMLElement[]) {}
}