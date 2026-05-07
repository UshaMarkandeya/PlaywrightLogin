import {Page, Locator, expect} from '@playwright/test'

export class ProductsPage{
    readonly page: Page
    readonly productsPage: Locator
    readonly listProduct: Locator
    readonly addProduct: Locator
    readonly removeProduct: Locator
    readonly checkCart: Locator
    readonly cartPage: Locator
    readonly continueShopping: Locator

    constructor(page:Page){
        this.page = page
        this.productsPage= page.locator(".title")
        this.listProduct= page.locator(".inventory_item_name")
        this.addProduct= page.locator("#add-to-cart-sauce-labs-backpack")
        this.removeProduct= page.locator("#remove-sauce-labs-backpack")
        this.checkCart= page.locator(".shopping_cart_link")
        this.cartPage= page.locator("text=Your Cart")
        this.continueShopping= page.locator("#continue-shopping")

    }

    async productPage(){
        await expect(this.productsPage).toBeVisible()
    }
    
    async getProductCount(): Promise<number> {
  return await this.listProduct.count()
}

async addAnItem(){
    await this.addProduct.click()
}

async removeItems(){
    await this.removeProduct.click()
}
async checkout(){
    await this.checkCart.click()

}
async verifyCartPage(){
    await expect(this.cartPage).toBeVisible()
}

async backToShopping(){
    await this.continueShopping.click()

}

}


