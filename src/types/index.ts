export type ApiListResponse<Type> = {
    total: number,
    items: Type[]
};

export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export type ProductItem = {
    _id: string,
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
    adress: string,
    items: ProductItem[],
    total: string,
    paymentType: PaymentType
}

type PaymentType = 'money' | 'card'
type Category = 'софт-скил' | 'другое' | 'дополнительное' | 'кнопка' | 'хард-скил'
type ProductItemInBasket = Pick<ProductItem, 'title' | 'price' | '_id'>

export interface IApi {
	readonly baseUrl: string
	get(uri: string): Promise<object>
	post(uri: string, data: object, method: ApiPostMethods): Promise<object>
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