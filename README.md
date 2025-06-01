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
- Presenter связывает View и Model, обрабатывая события и обновляя интерфейс через `EventEmitter`. \
В роли презентера выступает файл расположенный в `src/index.ts`, который так же является и точкой входа.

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

#### Список событий `eventEmiter`:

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
- `orderTypePyment:changed` — обновились данные типа оплаты
- `order:submit` — Клик по кнопке `Далее` в форме мыбора типа оплаты
- `contacts:submit` — Клик по кнопке `Оплатить` в форме ввода контактов покупателя
- `success:close` — Клик по кнопке `За новыми покупками!` в окне удачного заказа
- `input:changed` — Обновились данные ошибок валидации в полях ввода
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
private _cdnUrl: string = CDN_URL // адрес для загрузки картинок товара
private _productUrl: string = '/product/' // адрес для получения товаров с api
private _orderUrl: string = '/order' // адрес для отправки покупки
```

#### Конструктор:

- `baseUrl: string` — URL сервера
```
constructor(baseUrl:string){
        super(baseUrl)
    }
```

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
private _productsList: Map<string, ProductItem> // содержит список товаров
private _order: Order // содержит данные заказа
private _basket: BasketData // содержит данные корзины
private _validResult:ValidResult // содержит данные результата валидации форм
```
#### Конструктор:
Принимает объект с данными и экземпляр класса `eventEmitter`. Создаёт пустые данные для корзины и дефолтные данные для валидации форм
```
constructor(data:Partial<IModelData>,eventEmitter:IEvents){
        super(data,eventEmitter)
        this.clearOrder()
        this._validResult = {
            orderValid: {
                validResult: false
            },
            contactsValid: {
                validResult: false
            }
        }
    }
```

#### Методы класса:

 - `set productsList(products:ProductItem[])` — сеттер для сохранения списка товаров в поле `_productsList`
 - `get productsList():ProductItem[]` — геттер для получения списка товаров из поля `_productsList`
 - `set addrres(addrres:string)` — сеттер для сохранения адреса покупателя в поле `_order`
 - `set paymentType(paymentType:string)` — сеттер для сохранения типа оплаты в поле `_order`
 - `set email(email:string)` — сеттер для сохранения почты покупателя в поле `_order`
 - `set phone(phone:string)` — сеттер для сохранения телефона покупателя в поле `_order`
 - `get order():Order` — геттер для получения данных заказа из поля `_order`
 - `get basket():BasketData` — получить список id товаров и их сумму
 - `setProductInBasket(product:ProductItem):void` — метод для добавления товара в корзину
 - `addBasketInOrder(ids:string[]):void` — метод для добавления данных из корзины в поле `_order`
 - `removeProductInBasket(product:ProductItem):void` — удаление товара из корзины
 - `getValidateProductInBasket(id:string):boolean` — метод для проверки наличия товара в корзине
 - `getValidResult(validResult:ValidResult):ValidResult` — приватный метод для проверки полей форм на наличие данных
 - `validForm():ValidResult` — метод возвращает результат валидации форм
 - `changedData(input:string):void` — приватный метод для создания события `input:changed`
 - `clearOrder():void` — очистка корзины и заказа от всех данных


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
- `set pageLock(lock:boolean)` — блокирует прокрутку страницы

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
private _cardButton?:HTMLButtonElement // HTML элемент кнопки карточки
private _cardIndexInBasket?:HTMLElement // HTML элемент индекса карточки в корзине
 ```

 #### Конструктор:
Конструктор принимает HTMLElement темплейта карточки товара и необязательное событие `action`.
Далее с помощью утилиты `ensureElement` производится поиск необходимых элементов по классу и запись в соответствующие поля.
При наличии события, на кнопки удаления карточки из корзины или добавления в корзину навешивается обработчик 
```
constructor(container:HTMLElement, action?:Action){
        super(container)
        this._cardTitle = ensureElement<HTMLElement>('.card__title', container)
        this._cardPrice = ensureElement<HTMLElement>('.card__price', container)
        this._cardCategory = container.querySelector('.card__category')
        this._cardDescription = container.querySelector('.card__text')
        this._cardImg = container.querySelector('.card__image')
        this._cardButton = container.querySelector('.card__button')
        this._cardIndexInBasket = container.querySelector('.basket__item-index')
        if(action.onClick){
            if(this._cardButton){
                this._cardButton.addEventListener('click', action.onClick)
            }else{
                container.addEventListener('click', action.onClick)
            }
        }
    }
```
#### Методы класса:
- `set image(src:string)` — сеттер для отображения картинки товара
- `set title(title:string)` — сеттер для отображения названия товара
- `set category(category:string)` — сеттер для отображения категории товара
- `set price(price:number|null)` — сеттер для отображения цены товара
- `set description(description:string)` — сеттер для отображения описания товара
- `set toggleItemInBasket(index:number)` — сеттер для отображения индекса товара в корзине
- `set buttonText(text:string)` — сеттер для отображения текста кнопки товара
- `set buttonDisabled(check:boolean)` — сеттер для деактивации кнопки товара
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
		this.setDisabled(this._basketBtn, true)
		this._basketBtn.addEventListener('click', ()=>{eventEmiter.emit(`basketSubmit:click`)})
		}
```

#### Методы класса:
- `set basketPrice(total: number) {}` — добавить общую стоимость корзины
- `set productList(items: HTMLElement[]) {}` — добавить список карточек товаров

---

### `OrderView`

Компонент формы выбора способа оплаты и данных клиента.
Наследуется от `Form` с использованием типа данных `Order`

#### Поля класса: 

Все поля защищены и используются только для внутренней реализации методов.

 ```
    private _inputEmail?: HTMLInputElement // HTML элемент поля ввода email покупателя
	private _inputPhone?: HTMLInputElement // HTML элемент поля ввода телефона покупателя
    private _inputAdres?: HTMLInputElement // HTML элемент поля ввода адреса доставки покупателя
	private _buttonCard?: HTMLButtonElement // HTML элемент кнопки онлайн облаты
	private _buttonCash?: HTMLButtonElement // HTML элемент кнопки оплаты при получении
    private _eventEmiter:IEvents // содержит экземпляр `eventEmiter`
 ```

 #### Конструктор:
Конструктор принимает HTMLElement формы и экземпляр класса `eventEmiter`.
Далее с помощью утилиты `ensureElement` производится поиск необходимых элементов по классу и запись в соответствующие поля,  
навешиваются слушатели на кнопки и задаются пустые значения для полей ввода.
```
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
```

#### Методы класса:

- `set address(val: string)` — добавить адрес
- `set phone(val: string)` — добавить номер
- `set email(val: string)` — добавить почту
- `private get online():HTMLButtonElement` — приватный метод для получения кнопки типа оплаты
- `private get cash():HTMLButtonElement` — приватный метод для получения кнопки типа оплаты
- `private set activeBtn(payment: PaymentItem)` — приватный метод для переключения стиля кнопки типа оплаты
- `activeBtnDisabled(payment: PaymentType)` — метод для сброса стиля кнопки оплаты
- `private changedPaymentFormData(paymentType:PaymentType)` — приватный метод для создания события для активной кнопки типа оплаты

---

### `SuccessView`

Компонент модального окна отображающий результат удачной оплаты заказа.
Наследуется от `Component` с использованием типа данных `Order`

#### Поля класса: 

Все поля защищены и используются только для внутренней реализации методов.

 ```
	private _closeBtn: HTMLButtonElement // HTML элемент кнопки закрытия окна
	private _orderDescription: HTMLElement // HTML элемент с описанием списанной суммы за заказ
 ```

 #### Конструктор:
Конструктор принимает HTMLElement млдалки и событие типа `Action`.
Далее с помощью утилиты `ensureElement` производится поиск необходимых элементов по классу и запись в соответствующие поля.
```
	constructor(container: HTMLElement, action:Action) {
		super(container);
		this._closeBtn = container.querySelector('.order-success__close')
		this._orderDescription = container.querySelector('.order-success__description')
		if(action?.onClick){
			this._closeBtn.addEventListener('click', action.onClick)
		}
	}
```

#### Методы класса:
- `set total(total: number)` — добавить стоимость заказа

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
    category: string, // категория товара
    title: string, // название товара
    description: string, // описание товара
    image: string, // изображение товара
    price: number | null // цена
}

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
    paymentType: PaymentType | string // способ оплаты
}

type PaymentType = 'online' | 'cash' // способ оплаты
```

#### Тип `BasketData`:
```
type BasketData = {
    type BasketData = Pick<Order, 'items'| 'total'> // Список из id товаров и общая сумма товаров
}
```

#### Тип `InputChangeResuld`:

```
type InputChangeResuld = {
    field:string, // имя поля ввода
    value:string // данные поля ввода
}
```

#### Типы `ValidData` и `ValidResult`:

```
type ValidData = {
    valid:ValidResult, // содержит результат валидации форм
    input: string // имя поля ввода или кнопки выбора типа оплаты
}

type ValidResult = {
    contactsValid: {
        emailErrorMessage?: string // текст ошибки при пустом поле email
        phoneErrorMessare?: string, // текст ошибки при пустом поле phone
        validResult:boolean // результат валидации формы контактов
    },
    orderValid: {
        addrresErrorMessage?: string // текст ошибки при пустом поле addrres
        paymentErrorMessare?: string, // текст ошибки при пустом поле payment
        validResult:boolean // результат валидации формы заказа
    }
}
```

#### Тип `Action`:

```
type Action = {
	onClick: (evt: MouseEvent) => void // тип обработчика событий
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