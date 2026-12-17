import { Locator, Page } from "@playwright/test";
import BasePage from "../BasePage";
import SigninModal from "./components/signinModal";
import GaragePage from "./../GaragePage/GaragePage";
import { TSignInData } from "./types";


export default class MainPage extends BasePage {
    private guestLoginBtn: Locator
    private signInButton: Locator

    constructor(page: Page){
        super(page, "/")
        this.guestLoginBtn = page.getByText("Guest log in")
        this.signInButton = page.getByText("Sign In")
    }


    async loginAsGuest(){
        await this.guestLoginBtn.click()
    }


    async loginAs(data: TSignInData){
        await this.signInButton.click()
        const modal = new SigninModal(this.page)
        await modal.fillFormAndSubmit(data)
        return new GaragePage(this.page)
    }

    async openSignInModal(){
        await this.signInButton.click()
        return new SigninModal(this.page)
    }



}





   // private _page: Page;

    // constructor(page: Page){
    //     this._page = page
    // }