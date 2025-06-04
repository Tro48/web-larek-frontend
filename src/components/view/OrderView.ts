import { IEvents, Order, PaymentType } from '../../types';
import { Form } from './Form';

export class OrderView extends Form<Order> {

    private _inputEmail?: HTMLInputElement
	private _inputPhone?: HTMLInputElement
    private _inputAdres?: HTMLInputElement
	private _buttonCard?: HTMLButtonElement
	private _buttonCash?: HTMLButtonElement
	private _eventEmiter:IEvents

	constructor(container: HTMLFormElement, eventEmiter: IEvents) {
		super(container, eventEmiter);
		this._eventEmiter = eventEmiter
		this._inputAdres = container.elements.namedItem('address') as HTMLInputElement
		this._inputEmail = container.elements.namedItem('email') as HTMLInputElement
		this._inputPhone = container.elements.namedItem('phone') as HTMLInputElement
        this._buttonCard = container.elements.namedItem('card') as HTMLButtonElement
		this._buttonCash = container.elements.namedItem('cash') as HTMLButtonElement

		if(this._buttonCard && this._buttonCash){
			this._buttonCard.addEventListener('click',()=>{
				this.changedPaymentFormData('online')
			})
			this._buttonCash.addEventListener('click',()=>{
				this.changedPaymentFormData('cash')
			})
		}

		this._inputAdres? this._inputAdres.value = '': false
		this._inputEmail? this._inputEmail.value = '': false
		this._inputPhone? this._inputPhone.value = '': false
	}
	set address(address: string) {
		this._inputAdres.value = address
	}
	set phone(phone: string) {
		this._inputPhone.value = phone
	}
	set email(email: string) {
		this._inputEmail.value = email
	}
	private get online():HTMLButtonElement{
		return this._buttonCard
	}
	private get cash():HTMLButtonElement{
		return this._buttonCash
	}
	private set activeBtn(payment: PaymentType) {
		this.toggleClass(this._buttonCard, 'button_alt-active', false)
		this.toggleClass(this._buttonCash, 'button_alt-active', false)
		this.toggleClass(this[payment], 'button_alt-active', true)
	}
	activeBtnDisabled(payment: PaymentType){
		if(this[payment].classList.contains('button_alt-active')){
			this.toggleClass(this[payment], 'button_alt-active', false)
		}
	}
	private changedPaymentFormData(paymentType:PaymentType){
		this.activeBtn = paymentType
		this._eventEmiter.emit('orderTypePyment:changed', {
			field: 'payment',
			value: paymentType
		})
	}

}