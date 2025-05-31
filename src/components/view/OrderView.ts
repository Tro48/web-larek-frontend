import { IEvents, Order, PaymentType } from '../../types';
import { Form } from './Form';



export class OrderView extends Form<Order> {

    private _inputEmail?: HTMLInputElement
	private _inputPhone?: HTMLInputElement
    private _inputAdres?: HTMLInputElement
	private _buttonCard?: HTMLButtonElement
	private _buttonCash?: HTMLButtonElement
	private _buttonContactsSubmit?:HTMLButtonElement
	private _paymentType:PaymentType
	private _eventEmiter:IEvents

	constructor(container: HTMLFormElement, eventEmiter: IEvents) {
		super(container, eventEmiter);
		this._eventEmiter = eventEmiter
		this._inputAdres = container.elements.namedItem('address') as HTMLInputElement
		this._inputEmail = container.elements.namedItem('email') as HTMLInputElement
		this._inputPhone = container.elements.namedItem('phone') as HTMLInputElement
        this._buttonCard = container.elements.namedItem('card') as HTMLButtonElement
		this._buttonCash = container.elements.namedItem('cash') as HTMLButtonElement
		this._buttonContactsSubmit = container.querySelector('.contacts__button')

		if(this._buttonCard && this._buttonCash && this._inputAdres){
			this._buttonCard.addEventListener('click',()=>{
				this._paymentType = 'online'
				this.changedPaymentFormData()
			})
			this._buttonCash.addEventListener('click',()=>{
				this._paymentType = 'cash'
				this.changedPaymentFormData()
			})
			this._inputAdres.addEventListener('change', ()=>{
				this.changedPaymentFormData()
			})
			container.addEventListener('submit',()=>{
				eventEmiter.emit('order:submit')
			})
		}
		if(this._inputEmail && this._inputPhone ){
			this._inputEmail.addEventListener('change', ()=>{
				eventEmiter.emit('contacts:changed', {
					email:this._inputEmail.value,
					phone:this._inputPhone.value
				})
			})
			this._inputPhone.addEventListener('change', ()=>{
				eventEmiter.emit('contacts:changed', {
					email:this._inputEmail.value,
					phone:this._inputPhone.value
				})
			})
			this._buttonContactsSubmit.addEventListener('submit',()=>{
				eventEmiter.emit('contacts:submit')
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
	set activeBtn(payment: PaymentType) {
		this.toggleClass(this._buttonCard, 'button_alt-active', false)
		this.toggleClass(this._buttonCash, 'button_alt-active', false)
		this.toggleClass(this[payment], 'button_alt-active', true)
	}
	private changedPaymentFormData(){
		this._eventEmiter.emit('orderTypePyment:changed', {
			payment: this._paymentType,
			address:this._inputAdres.value
		})
	}

}