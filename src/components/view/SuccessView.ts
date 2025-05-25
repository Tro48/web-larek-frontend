import { IEvents, Order } from '../../types';
import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';

export class SuccessView extends Component<Order> {
	protected _closeBtn: HTMLButtonElement
	protected _orderDescription: HTMLElement

	constructor(container: HTMLElement, eventEmiter:IEvents) {
		super(container);
		this._closeBtn = ensureElement<HTMLButtonElement>('.order-success__close')
		this._orderDescription = ensureElement<HTMLElement>('.order-success__description')
	}
	set total(total: number) {}
}