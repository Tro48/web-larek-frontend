# Проектная работа "Веб-ларек"

Стек: HTML, SCSS, TS, Webpack

Структура проекта:
- src/ — исходные файлы проекта
- src/components/ — папка с JS компонентами
- src/components/base/ — папка с базовым кодом

Важные файлы:
- src/pages/index.html — HTML-файл главной страницы
- src/types/index.ts — файл с типами
- src/index.ts — точка входа приложения
- src/scss/styles.scss — корневой файл стилей
- src/utils/constants.ts — файл с константами
- src/utils/utils.ts — файл с утилитами

## Установка и запуск
Для установки и запуска проекта необходимо выполнить команды

```
npm install
npm run start
```

или

```
yarn
yarn start
```
## Сборка

```
npm run build
```

или

```
yarn build
```
## Архитектура
Приложение использует MVP-парадигму, обеспечивая четкое разделение обязанностей и легкую поддержку.

#### Слои:

- View отображает данные и взаимодействует с пользователем, обновляясь при изменениях модели.
- Model хранит данные и управляет бизнес-логикой.
- Presenter связывает View и Model, обрабатывая события и обновляя интерфейс через `EventEmitter`.

## Базовые компоненты

Базовые компоненты расположены в `src/components/base/`

---
### `Api`

Компонент для запросов на сервер  

#### Конструктор:
- `baseUrl: string` — URL сервера
- `options?: RequestInit = {}` — необязательные настройки ( headers и т.п.)

#### Методы:
  - `get(uri: string): Promise<object>` — GET запрос
  - `post(uri: string, data: object, method: ApiPostMethods): Promise<object>` — POST запрос с указанием метода
  - `protected handleResponse(response: Response): Promise<object>` - обработка ответа сервера. Метод приватный

---
### `EventEmitter`

Брокер событий в классическом исполнении. Служит механизмом связи между компонентами приложения. Он используется в презентере для обработки пользовательских действий и координации логики, а также в модели и представлении для генерации и реакции на события.
Имплементирует интерфейс `IEvents`.

#### Методы класса `EventEmitter`:
- `on<T extends object>(eventName: EventName, callback: (event: T) => void)` — Установить обработчик на событие
- `off(eventName: EventName, callback: Subscriber)` — Снять обработчик с события
- `emit<T extends object>(eventName: string, data?: T)` — Инициировать событие с данными
- `onAll(callback: (event: EmitterEvent) => void)` — Слушать все события
- `offAll()` — Сбросить все обработчики
- `trigger<T extends object>(eventName: string, context?: Partial<T>)` — Сделать коллбек триггер, генерирующий событие при вызове

---
### `Component`

Абстрактный базовый компонент.

#### Конструктор:
Принимает контейнер DOM элемента для дальнейшей работы с ним
```
protected constructor(protected readonly container: HTMLElement) {}
```
#### Методы:
- `toggleClass(element: HTMLElement, className: string, force?: boolean)` — Переключить класс
- `protected setText(element: HTMLElement, value: unknown)` — Установить текстовое содержимое
- `protected setDisabled(element: HTMLElement, state: boolean)` — Сменить статус блокировки
- `protected setHidden(element: HTMLElement)` — Скрыть элемент
- `protected setVisible(element: HTMLElement)` — Показать элемент
- `protected setImage(element: HTMLImageElement, src: string, alt?: string)` — Установить изображение с алтернативным текстом
- `render(data?: Partial<T>): HTMLElement` — Вернуть корневой DOM-элемент

---

### `Model`
Абстрактная модель для описания модели данных

#### Конструктор:
Принимает объект с данными и экземпляр класса `EventEmitter`
```
constructor(data: Partial<T>, protected events: IEvents) {
        Object.assign(this, data);
    }
```

#### Методы:
- `emit<T extends object>(eventName: string, data?: T)` — Сообщить всем что модель поменялась


## Слой данных

Компоненты слоя данных расположены в: `src/components/model/`

---

### `ApiProducts`:

Компонент для получения информации о товаре с сервера и отправки запроса на покупку.  
Наследуется от компонента `Api`.  
Имплементирует интерфейс `IApiProducts`

#### Поля класса: 
Все поля защищены и используются только для внутренней реализации методов
```
protected _cdnUrl: string = CDN_URL // адрес для загрузки картинок товара
protected _productUrl: string = '/product/' // адрес для получения товаров с api
protected _orderUrl: string = '/order' // адрес для отправки покупки
```

#### Конструктор:

- `baseUrl: string` — URL сервера

#### Методы класса:

Все методы возвращают промис.

- `getListProducts(): Promise<ProductItem[]>` — Метод возвращает список товаров
- `getProductItem(id: string): Promise<ProductItem>` — Метод возвращает конкретный товар по id
- `postOrder(data: Order): Promise<OrderResponse>` — Метод отправляет запрос на покупку.  
В случае удачного запроса возвращает id и сумму покупки, иначе ошибку с подробным описанием.

---

### `ModelData`:

Модуль для работы с данными. Содержит в себе список товаров и данные заказа. Производит необходимые вычисления с помощью методов. \
Имплементирует интерфейс `IModelData`

#### Поля класса: 

Все поля защищены и используются только для внутренней реализации методов

```
private _productsList: ProductItem[] // содержит список товаров
private _order: Order // содержит данные заказа
private _basket: BasketData // содержит данные корзины
```
#### Конструктор:
Принимает объект с данными и экземпляр класса `eventEmitter`. Создаёт пустые данные для корзины.
```
constructor(data:Partial<IModelData>,eventEmitter:IEvents){
        super(data,eventEmitter)
        this._basket = {
            items: [],
            total: 0
        }
    }
```

#### Методы класса:

 - `set productsList(products:ProductItem[])` — сеттер для сохранения списка товаров в поле `_productsList`
 - `get productsList():ProductItem[]` — геттер для получения списка товаров из поля `_productsList`
 - `set order(order:Order)` — сеттер для сохранения данных заказа в поле `_order`
 - `get order():Order` — геттер для получения данных заказа из поля `_order`
 - `get basket():BasketData` — получить список id товаров и их сумму
 - `getProduct(id:string):ProductItem` — метод для получения конкретного товара по id
 - `removeProductInBasket(id:string):void` — удаление товара из корзины по id
 - `setPaymentData(payment:string, address: string):void` — добавление данных оплаты и адреса доставки в заказ
 - `setOrderFormData(email:string, phone:string):void` — добавление данных клиента в заказ
 - `validPaymentForm():boolean` — валидация формы способа оплаты
 - `validOrderForm():boolean` — валидация формы данных клиента
 - `clearOrder():void` — очистка корзины от всех товаров
 - `calculateTotal():number` — подсчёт общей суммы заказа


## Слой представления

Компоненты слоя представления расположены в: `src/components/view/`

---
### `Modal`

Компонент модального окна с произвольным контентом, закрывается кнопкой или по клику на оверлей. Используется для карточек, корзины и форм. Наследуется от `Component`. В качестве типа данных использует интерфейс `IModalData`.

#### Конструктор:
Принимает HTMLElement DOM - дерева и экземпляр класса `eventEmitter`
```
constructor(container: HTMLElement, protected events: IEvents) {}
```
#### Методы класса:
- `set content(count: HTMLElement)` — добавить содержимое в модальное окно
- `open()` — открыть модалку
- `close()` — закрыть модалку
- `render(data: IModalData): HTMLElement` — возвращает готовый HTMLElement

---
### `Form`

Компонент формы ввода с обработкой ошибок. Создаёт обработчики для событий input и submit.  \
Наследуется от `Component`. В качестве типа данных использует интерфейс `IFormState`.

#### Конструктор:
Принимает HTML элемент формы и экземпляр класса `eventEmitter`
```
constructor(protected container: HTMLFormElement, protected events: IEvents)
```

#### Методы:
- `protected onInputChange(field: keyof T, value: string)` — генерирует событие при изменении поля формы
- `set errors(val: string)` — устанавливает текст ошибки
- `set valid(value: boolean)` — изменяет состояние кнопки формы в зависимости от результата валидации
- `render(state: Partial<T> & IFormState)` — возвращает HTML элемент формы
---
### `PageView`

Компонент главной страницы. Отображает каталог товаров на странице и количество товаров в корзине.  
Наследуется от `Component` с использованием типа данных `ProductItem`

#### Поля класса: 

Все поля защищены и используются только для внутренней реализации методов.
```
private _pageWrapper:HTMLElement // содержит контейнер с контентом главной страницы 
private _headerBasket:HTMLButtonElement // содержит кнопку корзины 
private _headerBasketCounter:HTMLElement // содержит счётчик количества товаров в корзине
private _catalog:HTMLElement // содержит контейнер каталога товаров
```

#### Конструктор:
Конструктор принимает HTMLElement главной страницы и экземпляр класса `eventEmiter`.
Далее с помощью утилиты `ensureElement` производится поиск необходимых элементов по классу и запись в соответствующие поля. Добавляется слушатель события на элемент корзины и в случае клика создаётся событие `basket:click`
```
constructor(container:HTMLElement, eventEmiter:IEvents){
        super(container)
        this._pageWrapper = ensureElement<HTMLElement>('.page__wrapper')
        this._headerBasket = ensureElement<HTMLButtonElement>('.header__basket')
        this._headerBasketCounter = ensureElement<HTMLElement>('.header__basket-counter')
        this._catalog = ensureElement<HTMLElement>('.gallery')

        this._headerBasket.addEventListener('click', ()=>{eventEmiter.emit(`basket:click`)})
    }
```

#### Методы класса:

- `set catalog(items: HTMLElement[]){}` — Добавляет товары в каталог
- `set headerBasketCounter(count:number){}` — Добавляет актуальное количество товаров в счётчик корзины

---

### `CardView`
Компонент карточки товара на главной странице и в модальном окне.
Наследуется от `Component` с использованием типа данных `ProductItem`

#### Поля класса: 

Все поля защищены и используются только для внутренней реализации методов.

 ```
private _cardCategory:HTMLElement // HTML элемент категории карточки товара
private _cardTitle:HTMLElement // HTML элемент заголовка карточки товара
private _cardDescription?: HTMLElement // HTML элемент описания карточки товара
private _cardImg:HTMLImageElement // HTML элемент картинки карточки товара
private _cardPrice:HTMLElement // HTML элемент цены карточки товара
 ```

 #### Конструктор:
Конструктор принимает HTMLElement темплейта карточки товара и экземпляр класса `eventEmiter`.
Далее с помощью утилиты `ensureElement` производится поиск необходимых элементов по классу и запись в соответствующие поля.
```
constructor(container:HTMLElement, eventEmiter:IEvents){
    super(container)
    this._cardCategory = container.querySelector('.card__category')
    this._cardTitle = ensureElement<HTMLElement>('.card__title', container)
    this._cardDescription = container.querySelector('.card__text')
    this._cardImg = container.querySelector('.card__image')
    this._cardPrice = ensureElement<HTMLElement>('.card__price', container)

    container.addEventListener('click',()=> eventEmiter.emit(`catalog:click`, container))
}
```
---
### `BasketView`

Компонент корзины товаров.
Наследуется от `Component` с использованием типа данных `Order`

#### Поля класса: 

Все поля защищены и используются только для внутренней реализации методов.

 ```
	protected _productList: HTMLElement // HTML элемент который содержит список товаров
	protected _basketTotalPrice: HTMLElement // HTML элемент итоговой суммы корзины
	protected _basketBtn: HTMLButtonElement // HTML элемент кнопки "Оформить"
 ```

 #### Конструктор:
Конструктор принимает HTMLElement корзины и экземпляр класса `eventEmiter`.
Далее с помощью утилиты `ensureElement` производится поиск необходимых элементов по классу и запись в соответствующие поля.
```
	constructor(container: HTMLElement, eventEmiter: IEvents) {
		super(container);
		this._productList = ensureElement<HTMLButtonElement>('.basket__list', container)
		this.productList = []
		this._basketTotalPrice = ensureElement<HTMLElement>('.basket__price',container)
		this._basketBtn = ensureElement<HTMLButtonElement>('.basket__button', container)
		}
```

#### Методы класса:
- `set basketPrice(total: number) {}` — добавить общую стоимость корзины
- `set basketList(items: HTMLElement[]) {}` — добавить список карточек товаров

---

### `OrderView`

Компонент формы выбора способа оплаты и данных клиента.
Наследуется от `Form` с использованием типа данных `Order`

#### Поля класса: 

Все поля защищены и используются только для внутренней реализации методов.

 ```
    protected _inputEmail?: HTMLInputElement // HTML элемент поля ввода email покупателя
	protected _inputPhone?: HTMLInputElement // HTML элемент поля ввода телефона покупателя
    protected _inputAdres?: HTMLInputElement // HTML элемент поля ввода адреса доставки покупателя
	protected _buttonCard?: HTMLButtonElement // HTML элемент кнопки онлайн облаты
	protected _buttonCash?: HTMLButtonElement // HTML элемент кнопки оплаты при получении
 ```

 #### Конструктор:
Конструктор принимает HTMLElement формы и экземпляр класса `eventEmiter`.
Далее с помощью утилиты `ensureElement` производится поиск необходимых элементов по классу и запись в соответствующие поля.
```
	constructor(container: HTMLFormElement, eventEmiter: IEvents) {
		super(container, eventEmiter);
		this._inputAdres = container.elements.namedItem('address') as HTMLInputElement
		this._inputEmail = container.elements.namedItem('email') as HTMLInputElement
		this._inputPhone = container.elements.namedItem('phone') as HTMLInputElement
        this._buttonCard = container.elements.namedItem('online') as HTMLButtonElement
		this._buttonCash = container.elements.namedItem('cash') as HTMLButtonElement
	}
```

#### Методы класса:

- `set address(val: string) {}` — добавить адрес
- `set phone(val: string) {}` — добавить номер
- `set email(val: string) {}` — добавить почту
- `set activeBtn(payment: PaymentItem) {}` — добавить способ оплаты
- `clearAllInputs() {}` — очистить все поля формы

---

### `SuccessView`

Компонент модального окна отображающий результат удачной оплаты заказа.
Наследуется от `Component` с использованием типа данных `Order`

#### Поля класса: 

Все поля защищены и используются только для внутренней реализации методов.

 ```
	protected _closeBtn: HTMLButtonElement // HTML элемент кнопки закрытия окна
	protected _orderDescription: HTMLElement // HTML элемент с описанием списанной суммы за заказ
 ```

 #### Конструктор:
Конструктор принимает HTMLElement млдалки и экземпляр класса `eventEmiter`.
Далее с помощью утилиты `ensureElement` производится поиск необходимых элементов по классу и запись в соответствующие поля.
```
	constructor(container: HTMLElement, eventEmiter:IEvents) {
		super(container);
		this._closeBtn = ensureElement<HTMLButtonElement>('.order-success__close')
		this._orderDescription = ensureElement<HTMLElement>('.order-success__description')
	}
```

#### Методы класса:
- `set total(total: number) {}` — добавить стоимость заказа

## Типы данных и интерфейсы

Типы данных и интерфейсы расположены в `src/types/index.ts`

---

### Типы данных

---

#### Тип `ApiListResponse`:

```
type ApiListResponse<Type> = {
    total: number, // общее количество товаров
    items: Type[] // список товаров
};
```
#### Тип `ApiPostMethods`:
```
type ApiPostMethods = 'POST' | 'PUT' | 'DELETE' //запросы к серверу
```
#### Тип `ProductItem`:
```
type ProductItem = {
    id: string, // id товара
    category: Category, // категория товара
    title: string, // название товара
    description: string, // описание товара
    image: string, // изображение товара
    price: number | null // цена
}

type Category = 'софт-скил' | 'другое' | 'дополнительное' | 'кнопка' | 'хард-скил' // Список возможных типов категорий
```
#### Тип `OrderResponse`:

```
type OrderResponse = {
    id: string, //id заказа
    total: number //сумма заказа
}
```

#### Тип `ResponseError`:

```
type ResponseError = {
    error: string //ошибка в запросе
}
```
#### Тип `Order`:
```
type Order = {
    email: string, // email покупателя
    phone: string, // номер телефона покупателя
    adress: string, // адрес покупателя
    items: string[], // список id товаров
    total: number, // сумма к оплате
    paymentType: PaymentType // способ оплаты
}

type PaymentType = 'online' | 'cash' // способ оплаты
```

#### Тип `BasketData`:
```
type BasketData = {
    type BasketData = Pick<Order, 'items'| 'total'> // Список из id товаров и общая сумма товаров
}
```

### Интерфейсы классов
---

#### Интерфейс `IApi`:
```
interface IApi {
	readonly baseUrl: string //Базовый адрес сервера
	get(uri: string): Promise<object> // Получение данных с сервера. Возвращает промис
	post(uri: string, data: object, method: ApiPostMethods): Promise<object> // Отправка данных на сервер. Возвращает промис
}
```

#### Интерфейс `IApiProducts`:
```
interface IApiProducts {
    getListProducts(): Promise<ProductItem[]> // возвращает список товаров в виде промиса
    getProductItem(id: string): Promise<ProductItem> // возвращает товар с заданным id в виде промиса
    postOrder(data: Order): Promise<OrderResponse> // в качестве аргумента принимает данные о покупке. Возвращает промис с результатом
}
```

#### Интерфейс `ICard`:
```
interface ICard {
    cardData: ProductItem, //  Наследует типы из ProductItem
    buttonText?: 'Купить' | 'В корзину' // Варианты типов надписи кнобки. Необязательный тип
}
```

#### Интерфейс `IBasket`:
```
interface IBasket {
    items: ProductItemInBasket[], // Список товаров в корзине
    total: number, // Общая стоимость товаров
    buttonActive: boolean // Состояние кнопки корзины
}

type ProductItemInBasket = Pick<ProductItem, 'title' | 'price' | '_id'> // наследует из типа ProductItem название, цену товара и id
```

#### Интерфейс `IEvents`:
```
interface IEvents {
    on<T extends object>(event: EventName, callback: (data: T) => void): void; // Добавляет обработчик события
    emit<T extends object>(event: string, data?: T): void; // Инициирует событие
    trigger<T extends object>(event: string, context?: Partial<T>): (data: T) => void; // Создаёт коллбек при срабатывания события 
}
```

#### Интерфейс `IModalData`:

```
interface IModalData {
    content: HTMLElement // В качестве контента содержит элемент DOM-дерева
}
```
#### Интерфейс `IFormState`:
```
interface IFormState {
    valid: boolean // содержит результат валидации в виде булево значения
    errors: string // содержит сообщение об ошибке
}
```

## Список событий `eventEmiter`:

- `catalog:changed` — Каталог товаров обновлён
- `catalog:click` — Клик по карточке в каталоге
- `modal:open` — Открытие модалки
- `modal:close` — Закрытие модалки
- `cardButton:click` — Клик по кнопке карточки
- `cardButton:textRemove` — Изменение текста кнопки карточки на `Удалить из корзины`
- `cardButton:textAdd` — Изменение текста кнопки карточки на `В корзину`
- `basket:changed` — Обновилось содержимое корзины
- `basket:click` — Клик по корзине
- `card:delete` — Удаление товара из корзины
- `basketSubmit:click` — Клик по кнопке `Оформить` в корзине
- `orderTypePyment:changed` — оюновились данные формы доставки и типа оплаты
- `order:submit` — Клик по кнопке `Далее` в форме мыбора типа оплаты
- `contacts:submit` — Клик по кнопке `Оплатить` в форме ввода контактов покупателя
- ``success:close`` — Клик по кнопке `За новыми покупками!` в окне удачного заказа
- `order:changed` — Обновились данные заказа
- `input:error` — Обновились данные ошибок валидации в полях ввода
---