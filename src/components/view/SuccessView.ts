import { Action, IEvents, Order } from '../../types';
import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';

export class SuccessView extends Component<Order> {
	protected _closeBtn: HTMLButtonElement
	protected _orderDescription: HTMLElement

	constructor(container: HTMLElement, action:Action) {
		super(container);
		this._closeBtn = container.querySelector('.order-success__close')
		this._orderDescription = container.querySelector('.order-success__description')
		if(action?.onClick){
			this._closeBtn.addEventListener('click', action.onClick)
		}
	}
	set total(total: number) {
		this.setText(this._orderDescription, `Списано ${total} синапсов`)
	}
}