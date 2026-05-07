import {test} from '@playwright/test'
import { LoginPage } from '../PageObjects/login'
import { ProductsPage } from '../PageObjects/products'


let loginPage:LoginPage
let productsPage:ProductsPage

test.describe("login tests", ()=>{

    test.beforeEach("login", async({page})=>{
 loginPage = new LoginPage(page)
 productsPage= new ProductsPage(page)
 await page.goto("/")
    })

    test("positive scenario - Login successful", async({})=>{
       await loginPage.enterUsernamePassword("standard_user", "secret_sauce")
       await loginPage.clickForLoginSubmit()
       await productsPage.productPage()
    })
    test("invalid scenario", async({})=>{
        await loginPage.enterUsernamePassword("usha", "usha")
       await loginPage.clickForLoginSubmit()
       await loginPage.errorForInvalidInput()
    })

     test("blank username", async({})=>{
        await loginPage.enterUsernamePassword("", "secret_sauce")
       await loginPage.clickForLoginSubmit()
       await loginPage.errorForUsername()
    })

    test("blank password", async({})=>{
        await loginPage.enterUsernamePassword("standard_user", "")
       await loginPage.clickForLoginSubmit()
       await loginPage.errorForPassword()
    })

    test("blnak username and password", async({})=>{
        await loginPage.enterUsernamePassword("", "")
       await loginPage.clickForLoginSubmit()
       await loginPage.errorForUsername()
    })

    





})