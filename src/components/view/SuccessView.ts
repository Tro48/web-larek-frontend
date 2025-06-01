import { Action, Order } from '../../types';
import { Component } from '../base/Component';

export class SuccessView extends Component<Order> {
	private _closeBtn: HTMLButtonElement
	private _orderDescription: HTMLElement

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