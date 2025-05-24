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
#### `Api`

Компонент для запросов на сервер  

#### Конструктор:
- `baseUrl: string` — URL сервера
- `options?: RequestInit = {}` — необязательные настройки ( headers и т.п.)

#### Методы:
  - `get(uri: string): Promise<object>` — GET запрос
  - `post(uri: string, data: object, method: ApiPostMethods): Promise<object>` — POST запрос с указанием метода
  - `protected handleResponse(response: Response): Promise<object>` - обработка ответа сервера. Метод приватный

---
#### `EventEmitter`

Брокер событий в классическом исполнении. Служит механизмом связи между компонентами приложения. Он используется в презентере для обработки пользовательских действий и координации логики, а также в модели и представлении для генерации и реакции на события.
Имплементирует интерфейс `IEvents`.

#### Методы класса `EventEmitter`:
- `on<T extends object>(eventName: EventName, callback: (event: T) => void)` — Установить обработчик на событие
- `off(eventName: EventName, callback: Subscriber)` — Снять обработчик с события
- `emit<T extends object>(eventName: string, data?: T)` — Инициировать событие с данными
- `onAll(callback: (event: EmitterEvent) => void)` — Слушать все события
- `offAll()` — Сбросить все обработчики
- `trigger<T extends object>(eventName: string, context?: Partial<T>)` — Сделать коллбек триггер, генерирующий событие при вызове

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
    items: ProductItem[], // список товаров
    total: string, // сумма к оплате
    paymentType: PaymentType // способ оплаты
}

type PaymentType = 'money' | 'card' // наличные или карта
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