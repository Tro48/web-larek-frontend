export type ApiListResponse<Type> = {
    total: number,
    items: Type[]
};

export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export type ProductItem = {
    id: string,
    category: Category,
    title: string,
    description: string,
    image: string,
    price: number | null
}

export type OrderResponse = {
    id: string,
    total: number
}

export type ResponseError = {
    error: string
}

export type Order = {
    email: string,
    phone: string,
    address: string,
    payment: PaymentType | string
    items: string[],
    total: number
}

export type BasketData = Pick<Order, 'items'| 'total'>

export type PaymentType = 'online' | 'cash'
type Category = 'софт-скил' | 'другое' | 'дополнительное' | 'кнопка' | 'хард-скил'
export type ProductItemInBasket = Pick<ProductItem, 'title' | 'price' | 'id'>
export type InputChangeResuld = {
    field:string,
    value:string
}
export type ValidData = {
    valid:validResult,
    input: string
}
export type validResult = {
    contactsValid: contactsValid,
    orderValid:orderValid
}
export type contactsValid = {
    emailErrorMessage?: string
    phoneErrorMessare?: string,
    validResult:boolean
}

export type orderValid = {
    addrresErrorMessage?: string
    paymentErrorMessare?: string,
    validResult:boolean
}
export type Action = {
	onClick: (evt: MouseEvent) => void
}

export type errorMessage = Pick<orderValid, 'addrresErrorMessage'| 'paymentErrorMessare'> | Pick<contactsValid, 'emailErrorMessage'| 'phoneErrorMessare'>
export interface IApi {
	readonly baseUrl: string
	get(uri: string): Promise<object>
	post(uri: string, data: object, method: ApiPostMethods): Promise<object>
}

export interface IApiProducts {
    getListProducts(): Promise<ProductItem[]>
    getProductItem(id: string): Promise<ProductItem>
    postOrder(data: Order): Promise<OrderResponse>
}

export interface IModelData{
    set productsList(products:ProductItem[])
    get productsList():ProductItem[]
    set order(order:Order)
    get order():Order & BasketData
    get basket():BasketData
    getProduct(id:string):ProductItem
    removeProductInBasket(id:string):void
    setPaymentData(payment:string, address: string):void
    setOrderFormData(email:string, phone:string):void
    validPaymentForm():boolean
    validOrderForm():boolean
    clearOrder():void
    calculateTotal():number
}

export interface ICard {
    cardData: ProductItem,
    buttonText?: 'Купить' | 'В корзину'
}

export interface IBasket {
    items: ProductItemInBasket[],
    total: number,
    buttonActive: boolean
}

export type EventName = string | RegExp;
export type Subscriber = Function;
export type EmitterEvent = {
    eventName: string,
    data: unknown
};

export interface IEvents {
    on<T extends object>(event: EventName, callback: (data: T) => void): void;
    emit<T extends object>(event: string, data?: T): void;
    trigger<T extends object>(event: string, context?: Partial<T>): (data: T) => void;
}

export interface IModalData {
    content: HTMLElement;
}