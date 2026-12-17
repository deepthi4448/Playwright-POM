import{Page, Locator} from "@playwright/test"

export class home{
    private readonly page: Page
    private readonly homeLink: Locator
    private readonly allproducts: Locator
    private readonly categorylink: Locator
    private readonly phoneslink: Locator
    private readonly laptopslink: Locator
    private readonly monitorlink: Locator



    constructor(page: Page) {
        this.page= page
        this.homeLink= this.page.locator("//a[text() = 'Home ']")
        this.allproducts= this.page.locator("//div[@id= 'c']")
        this.categorylink= this.page.locator("//a[@id = 'cat'] ")
        this.phoneslink= this.page.locator("//a[text()= 'Phones'] ")
        this.laptopslink= this.page.locator("//a[text()= 'Laptops'] ")
        this.monitorlink= this.page.locator("//a[text()= 'Monitors'] ")
    }

    async navigationtohomelink(){
        await this.homeLink.click()
    }

    async allproductslink(){
        await this.allproducts.click()
        const products= this.page.locator(".card-title")
        const productnames= await products.allInnerTexts()
        console.log(productnames)

    }

    async categoryLink() {
        await this.categorylink.click()
        const categoryitems= this.page.locator("#itemc")
        const categoryitemsnames= await categoryitems.allInnerTexts()
        console.log(categoryitemsnames)
    }

    async phones(){
        await this.phoneslink.click()
    }

    async monitors(){
        await this.monitorlink.click()
    }

    async laptop(){
        await this.laptopslink.click()
    }

    async Home(){
        await this.navigationtohomelink()
        await this.allproductslink()
        
    }
}