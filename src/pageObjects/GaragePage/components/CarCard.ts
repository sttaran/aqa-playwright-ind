import { Locator, Page } from "@playwright/test";
import BaseComponent from "../../components/BaseComponent";


export default class CarCard extends BaseComponent {
    mileageInput: Locator
    carTitle: Locator

    constructor(page: Page, container: Locator){
        super(page, container)
        this.mileageInput = this.container.locator('[name="miles"]')
        this.carTitle = this.container.locator('.car-group')
    }
}

