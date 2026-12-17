import {test, expect} from '../../src/fixtures/admindFixture'
import { ADMIN_STORAGE_STATE_PATH } from '../../src/constants/staorageStatePath'



test.use({
    storageState: ADMIN_STORAGE_STATE_PATH
})

test.describe("Garage", ()=>{

    test.beforeEach(async({garagePage})=>{
        await garagePage.navigate()

    })

    test('guest should be able to add a car', async({garagePage})=>{
        const inputData = {
            brand: 'BMW',
            model: 'X5',
            mileage: 123
        }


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