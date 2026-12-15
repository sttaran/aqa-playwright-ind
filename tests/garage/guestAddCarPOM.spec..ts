import {test, expect} from '@playwright/test'
import MainPage from '../../src/pageObjects/MainPage/MainPage'
import GaragePage from '../../src/pageObjects/GaragePage/GaragePage'



test.describe("Garage", ()=>{
    let mainPage: MainPage
    let garagePage: GaragePage

    test.beforeEach(async({page})=>{
        mainPage = new MainPage(page)
        garagePage = new GaragePage(page)
        await mainPage.navigate()
        await mainPage.waitLoaded()
    })

    test('guest should be able to add a car', async({page})=>{
        const inputData = {
            brand: 'BMW',
            model: 'X5',
            mileage: 123
        }

        await test.step("Login", async ()=>{
            await mainPage.loginAsGuest()
            await garagePage.waitLoaded()
        })
        

        await test.step("Add car", async ()=>{
            await garagePage.createCar(inputData)
        })

        await test.step("Check car on UI", async ()=>{
            const carCard = garagePage.getCarCardByBrandAndModel(inputData)
            await carCard.waitLoaded()
            
            await expect(carCard.mileageInput).toHaveValue(inputData.mileage.toString())

            await expect(carCard.container).toHaveScreenshot('carCard.png')
        })
        
    })
})