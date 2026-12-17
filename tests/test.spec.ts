import {test, expect} from "@playwright/test"
import {signup} from "./pages/signuppage"
import {Login} from "./pages/loginpage"

test.describe("POM TESTING", () => {
    test.describe.configure({mode: "serial"})//for executing serially
    
    //declare the url 
    const baseurl= "https://www.demoblaze.com/index.html"
    const commonpassword = "password123";

    //input values 
    let signupcredential: { username: string; password: string } | undefined;

    test.beforeEach("Launching website", async({page}) => {
        await page.goto(baseurl)
        await page.waitForLoadState("load")
    })

    //lets use signup.ts page and call the methods 
    test.only("Signup page testing using POM", async({page}) => {
        //first create new obj
        const signuppage= new signup(page)

        //declare the signup credentials using input values 
        signupcredential= {
            username: `Deepthi_${Date.now()}`,
            password: commonpassword,
        }

        //storing the recent username and password into the message var
        const message= await signuppage.signUp(
            signupcredential.username,
            signupcredential.password,
        )

        //verifying the alert after message 
        expect(message).toContain("Sign up successful.")
        //displaying the username and password
         console.log(`Username: ${signupcredential.username} & Password: ${signupcredential.password}`)
    })


    //login test => 
    test.only("Login function", async ({page}) => {
        //if error shows up throw a message
        if(!signupcredential){
            throw new Error("Signup Credentials are not available")
        }
        
        const loginobj= new Login(page)
        const message= await loginobj.login(
            signupcredential.username,
            signupcredential.password
        )

       // expect(message).toContain(`Welcome ${signupcredential.username}`)

    })



})

