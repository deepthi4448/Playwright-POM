import { Page, Locator } from "@playwright/test";

export class Login {
    private readonly page: Page
    private readonly loginlink: Locator
    private readonly username: Locator
    private readonly password: Locator
    private readonly loginbtn: Locator

    constructor (page: Page){
        this.page= page
        this.loginlink= this.page.locator("#login2")
        this.username= this.page.locator("#loginusername")
        this.password= this.page.locator("#loginpassword")

        this.loginbtn= this.page.locator("//button[text()= 'Log in']")

    }

    //methods 
    async navigationtologinlink(){
        await this.loginlink.click()
    }

    async usernameinput(name: string){
        await this.username.clear()
        await this.username.fill(name)
    }

    async passwordinput(ps: string){
        await this.password.clear()
        await this.password.fill(ps)
    }

    async loginBtn(){
        await this.loginbtn.click()
    }

    async login(username: string, password: string){
        await this.navigationtologinlink()
        await this.usernameinput(username)
        await this.passwordinput(password)
        await this.loginBtn()


    }

}