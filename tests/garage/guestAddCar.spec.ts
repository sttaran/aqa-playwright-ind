import {test, expect} from '@playwright/test'



test.describe("Garage", ()=>{

    test.only('guest should be able to add a car', async({page})=>{
        await page.goto("/")

        const loginBtn = page.getByText("Guest log in")
        const myProfileBtn = page.getByRole('button',{ name: "My profile"})
        const addCarBtn = page.getByText('Add car')


        const inputData = {
            brand: 'BMW',
            model: 'X5',
            mileage: 123
        }

        await test.step("Login", async ()=>{
            await loginBtn.click()
            await expect(myProfileBtn).toBeVisible()
        })
        


        await test.step("Add car", async ()=>{
            // await page.pause()
            const addCarModal = page.locator('app-add-car-modal')
            const brandSelect = addCarModal.locator('#addCarBrand')
            const modelSelect = addCarModal.locator('#addCarModel')
            const mileageInput = addCarModal.locator('#addCarMileage')
            const submitCarBtn = addCarModal.locator('.btn-primary')

            await addCarBtn.click()

            await brandSelect.selectOption(inputData.brand)
            await modelSelect.selectOption(inputData.model)
            await mileageInput.fill(inputData.mileage.toString())

            await submitCarBtn.click()
        })

        await test.step("Check car on UI", async ()=>{
            const carCard = page.locator('li.car-item', {hasText: `${inputData.brand} ${inputData.model}`}).first()
            const mileage = carCard.locator('[name="miles"]')

            await expect(carCard).toBeVisible()
            await expect(mileage).toHaveValue(inputData.mileage.toString())

            await expect(carCard).toHaveScreenshot('carCard.png')
        })
        
    })


    test("assertions", async ()=>{
        expect(2 + 2).toBe(4) // only for primitives

        expect(["hello"]).toEqual(["hello1"])
    })
})