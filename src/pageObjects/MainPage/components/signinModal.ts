import { Locator, Page } from "@playwright/test";
import BaseComponent from "../../components/BaseComponent";
import { TSignInData } from "../types";


export default class SigninModal extends BaseComponent {
    emailInput:Locator
    passwordInput:Locator
    loginButon:Locator

    constructor(page: Page){
        super(page, page.locator('app-signin-modal'))
        this.emailInput = this.container.locator("#signinEmail")
        this.passwordInput = this.container.locator("#signinPassword")
        this.loginButon = this.container.locator(".btn-primary")
    }


    async fillForm({email, password}: TSignInData) {
        await this.emailInput.fill(email)
        await this.passwordInput.fill(password)
    }

    async fillFormAndSubmit({email, password}: TSignInData) {
        await this.fillForm({email, password})
        await this.loginButon.click()
    }
}