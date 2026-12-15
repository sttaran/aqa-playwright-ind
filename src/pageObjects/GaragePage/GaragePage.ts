import { Locator, Page } from "@playwright/test";
import BasePage from "../BasePage";
import CarCard from "./components/CarCard";

type CarInputData = {
    brand: string
    model: string
    mileage: number
}

export default class GaragePage extends BasePage {
    myProfileBtn : Locator
    addCarModal: Locator
    modelSelect: Locator
    mileageInput: Locator
    submitCarBtn: Locator
    brandSelect: Locator
    addCarBtn: Locator

     constructor(page: Page){
        super(page, "/panel/garage")
        this.myProfileBtn = page.getByRole('button',{ name: "My profile"})
        this.addCarModal = page.locator('app-add-car-modal')
        this.addCarBtn = page.getByText('Add car')

        this.modelSelect = this.addCarModal.locator('#addCarModel')
        this.mileageInput = this.addCarModal.locator('#addCarMileage')
        this.submitCarBtn = this.addCarModal.locator('.btn-primary')
        this.brandSelect = this.addCarModal.locator('#addCarBrand')

     }

    async openAddCarPopup(){
        await this.addCarBtn.click()
    }

    async fillCarModal({brand, model, mileage}: CarInputData){
        await this.brandSelect.selectOption(brand)
        await this.modelSelect.selectOption(model)
        await this.mileageInput.fill(mileage.toString())       
    }

    async submitCarModal(){
         await this.submitCarBtn.click()
    }

    async createCar({brand, model, mileage}: CarInputData) {
        await this.openAddCarPopup()
        await this.fillCarModal({brand, model, mileage})
        await this.submitCarModal()
    }


     getCarCardByBrandAndModel({brand, model}: Omit<CarInputData, "mileage">){
        const carCardContainer = this.page.locator('li.car-item', {hasText: `${brand} ${model}`}).first()
        return new CarCard(this.page, carCardContainer)
    }
}