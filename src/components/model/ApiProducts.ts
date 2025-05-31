import {IApiProducts, ApiListResponse, ProductItem, Order, OrderResponse} from '../../types/index'
import {Api} from '../base/api'
import {CDN_URL} from '../../utils/constants'

export class ApiProducts extends Api implements IApiProducts {
    protected _cdnUrl: string = CDN_URL
    protected _productUrl: string = '/product/'
    protected _orderUrl: string = '/order'

    constructor(baseUrl:string){
        super(baseUrl)
    }

    async getListProducts(): Promise<ProductItem[]>{
        const result = await this.get(this._productUrl) as ApiListResponse<ProductItem>
        result.items.map((item)=>{
            item.image = this._cdnUrl + item.image.replace('.svg', '.png')
        })
        return result.items
    }
    async getProductItem(id: string): Promise<ProductItem>{
        const productItem = await this.get(this._productUrl + id) as ProductItem
        productItem.image = this._cdnUrl + productItem.image.replace('.svg', '.png')
        return productItem
    }
    async postOrder(data: Order): Promise<OrderResponse>{
        return await this.post(this._orderUrl, data) as OrderResponse
    }
}