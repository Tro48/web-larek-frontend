export type ApiListResponse<Type> = {
    total: number,
    items: Type[]
};

export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export type ProductItem = {
    id: string,
    category: string,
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
export type InputChangeResuld = {
    field:string,
    value:string
}
export type ValidData = {
    valid:ValidResult,
    input: string
}
export type ValidResult = {
    contactsValid: {
        emailErrorMessage?: string
        phoneErrorMessare?: string,
        validResult:boolean
    },
    orderValid: {
        addrresErrorMessage?: string
        paymentErrorMessare?: string,
        validResult:boolean
    }
}
export type Action = {
	onClick: (evt: MouseEvent) => void
}

export interface IModalData {
    content: HTMLElement 
}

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
    set addrres(addrres:string)
    set paymentType(paymentType:string)
    set email(email:string)
    set phone(phone:string)
    get order():Order
    get basket():BasketData
    setProductInBasket(product:ProductItem):void
    addBasketInOrder(ids:string[]):void
    removeProductInBasket(product:ProductItem):void
    getValidateProductInBasket(id:string):boolean
    getValidResult(validResult:ValidResult):ValidResult
    validForm():ValidResult
    changedData(input:string):void
    clearOrder():void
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
