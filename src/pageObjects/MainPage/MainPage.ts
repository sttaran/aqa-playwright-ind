import { Locator, Page } from "@playwright/test";
import BasePage from "../BasePage";


export default class MainPage extends BasePage {
    private guestLoginBtn: Locator

    constructor(page: Page){
        super(page, "/")
        this.guestLoginBtn = page.getByText("Guest log in")
    }


    async loginAsGuest(){
        await this.guestLoginBtn.click()
    }
}





   // private _page: Page;

    // constructor(page: Page){
    //     this._page = page
    // }