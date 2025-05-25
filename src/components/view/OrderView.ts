import { IEvents, Order } from '../../types';
import { Form } from './Form';

export class OrderView extends Form<Order> {

    protected _inputEmail?: HTMLInputElement
	protected _inputPhone?: HTMLInputElement
    protected _inputAdres?: HTMLInputElement
	protected _buttonCard?: HTMLButtonElement
	protected _buttonCash?: HTMLButtonElement

	constructor(container: HTMLFormElement, eventEmiter: IEvents) {
		super(container, eventEmiter);
		this._inputAdres = container.elements.namedItem('address') as HTMLInputElement
		this._inputEmail = container.elements.namedItem('email') as HTMLInputElement
		this._inputPhone = container.elements.namedItem('phone') as HTMLInputElement
        this._buttonCard = container.elements.namedItem('online') as HTMLButtonElement
		this._buttonCash = container.elements.namedItem('cash') as HTMLButtonElement
	}
	set address(val: string) {}
	set phone(val: string) {}
	set email(val: string) {}
	set activeBtn(payment: PaymentItem) {}
	clearAllInputs() {}
}