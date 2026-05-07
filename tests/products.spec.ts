import{test} from '@playwright/test'
import { LoginPage } from '../PageObjects/login'
import { ProductsPage } from '../PageObjects/products'

let loginPage: LoginPage
let productsPage:ProductsPage

test.describe("Add items to cart", ()=>{
    test.beforeEach("login", async({page})=>{
     loginPage = new LoginPage(page)
     productsPage= new ProductsPage(page)
     await page.goto("/")
        })

        test("counting the number of products", async()=>{
               await loginPage.enterUsernamePassword("standard_user", "secret_sauce")
               await loginPage.clickForLoginSubmit()
               await productsPage.productPage()
               const count = await productsPage.getProductCount()
   console.log("Number of products:", count)
     
            })

          test("adding a product", async()=>{
               await loginPage.enterUsernamePassword("standard_user", "secret_sauce")
               await loginPage.clickForLoginSubmit()
               await productsPage.productPage()
               await productsPage.addAnItem()
               await productsPage.checkout()
             
              
            })  

            test("removing a product", async()=>{
               await loginPage.enterUsernamePassword("standard_user", "secret_sauce")
               await loginPage.clickForLoginSubmit()
               await productsPage.productPage()
               await productsPage.addAnItem()
               await productsPage.checkout()
               await productsPage.verifyCartPage()
               await productsPage.backToShopping()
               await productsPage.removeItems()
              
            })  


})