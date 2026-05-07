import { expect, Page, Locator} from '@playwright/test'

export class LoginPage{
    readonly page : Page
    readonly username: Locator
    readonly password: Locator
    readonly submit: Locator
    readonly errorMessageForUsername : Locator
    readonly errorMessageForPassword: Locator
    readonly errorForInvalidError: Locator
    

    constructor (page:Page){
        this.page= page
        this.username= page.locator("#user-name")
        this.password = page.locator("#password")
        this.submit = page.locator("#login-button")
        this.errorMessageForUsername= page.locator("text=Epic sadface: Username is required")
        this.errorMessageForPassword= page.locator("text=Epic sadface: Password is required")
        this.errorForInvalidError= page.locator("text=Epic sadface: Username and password do not match any user in this service")
    }

   async enterUsernamePassword(user: string, pass:string){
         await this.username.fill(user)
         await this.password.fill(pass)

    }
    async clickForLoginSubmit(){
        await this.submit.click()
    }

    async errorForInvalidInput(){
        
        await expect(this.errorForInvalidError).toContainText("Username and password")
    }

    async errorForUsername(){
        
         await expect(this.errorMessageForUsername).toContainText("Username")
    }
     async errorForPassword(){
        
         await expect(this.errorMessageForPassword).toContainText("Password")
    }


   
        


}