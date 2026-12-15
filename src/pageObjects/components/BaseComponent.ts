import { expect, Locator, Page } from "@playwright/test";



export default class BaseComponent {
     container : Locator

    constructor(protected page: Page, container?: Locator){
        this.container = container ?? page.locator('html')
    }


    async waitLoaded(){
        await expect(this.container).toBeVisible()
    }
}