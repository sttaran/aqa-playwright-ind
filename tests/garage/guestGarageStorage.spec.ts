import {test, expect} from '@playwright/test'
import MainPage from '../../src/pageObjects/MainPage/MainPage'
import GaragePage from '../../src/pageObjects/GaragePage/GaragePage'



test.describe.only("Garage", ()=>{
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
            const carCard = garagePage.getCarCardByBrandAndModel(inputData)
            await carCard.waitLoaded()
        })


        await test.step("Read and write session storage", async ()=>{
           const sessionStorage = await page.evaluate(()=> window.sessionStorage.getItem("guestData"))

        //    if (!sessionStorage){
        //      throw new Error()
        //    }

           const state = JSON.parse(sessionStorage!)
            state.cars.push({
                        "id":2,
                        "brand":"BMW",
                        "model":"X6","logo":
                        "bmw.png","initialMileage":123,
                        "updatedMileageAt":"2026-12-17T18:24:37.162Z",
                        "carCreatedAt":"2026-12-17T18:24:37.162Z",
                        "carBrandId":2,"carModelId":8,"mileage":123
                    },
                     {
                        "id":3,
                        "brand":"BMW",
                        "model":"Z3","logo":
                        "bmw.png","initialMileage":123,
                        "updatedMileageAt":"2026-12-17T18:24:37.162Z",
                        "carCreatedAt":"2026-12-17T18:24:37.162Z",
                        "carBrandId":2,"carModelId":8,"mileage":123
                    })

            await page.evaluate((data)=> window.sessionStorage.setItem("guestData", JSON.stringify(data)), state)
            await page.reload()

            await page.pause()
        })
    })
})