import { Page, expect } from "@playwright/test";
import Header from "./components/Header";


export default class BasePage {
    header: Header

    constructor(protected page: Page, private pageUrl: string){
        this.header = new Header(page)
    }

    async navigate(){
        await this.page.goto(this.pageUrl)
    }

    async waitLoaded(){
        await expect(this.page).toHaveURL(this.pageUrl)
    }
}