import { Page, Locator } from "@playwright/test"

export class signup {
    //creating variables 
    private readonly page: Page
    private readonly signuplink: Locator
    private readonly username: Locator
    private readonly password: Locator
    private readonly submitbtn: Locator
    //constructor 
    constructor (page: Page){
        this.page= page;
        this.signuplink= this.page.locator("#signin2")

        this.username= this.page.locator("#sign-username")
        this.password= this.page.locator("#sign-password")
        this.submitbtn= this.page.locator("//button[text()= 'Sign up']")
    }


    //defining methods and events if necessary

    async navigation_to_signup(){//method to navigate and click to the signup link
        await this.signuplink.click()
    }

    async userName(name: string) {
        await this.username.clear()
        await this.username.fill(name)
    }

    
    async Password(ps: string){
        await this.password.clear()
        await this.password.fill(ps)
    }


    async submitBtn(){
        await this.submitbtn.click()
    }

//lets create one single method which includes all the created async methods and a dialog event to handle a alert

    async signUp(name: string, ps: string): Promise<string> {
        await this.navigation_to_signup()
        await this.userName(name)
        await this.Password(ps)

        //lets write the dialog event before the action submit btn
        const dialogPromise = this.page.waitForEvent('dialog')//waits and stores the event in the var
        await this.submitBtn()//calls the action method


        const dialog = await dialogPromise
        const message = dialog.message()
        await dialog.accept()//accepts the alert

        return message//returns message
    }


}