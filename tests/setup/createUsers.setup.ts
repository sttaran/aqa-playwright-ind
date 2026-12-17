import {test as setup} from "@playwright/test"
import MainPage from "../../src/pageObjects/MainPage/MainPage"
import {USERS} from "../../src/users/users"
import { ADMIN_STORAGE_STATE_PATH, SUPER_ADMIN_STORAGE_STATE_PATH } from "../../src/constants/staorageStatePath"


setup("Create users", async ()=>{
    // throw new Error("hahaahh")
    console.log("Create users")
})

setup("login as admin and save state", async ({page})=>{
        const mainPage = new MainPage(page)

        await mainPage.navigate()
        const garagePage = await mainPage.loginAs(USERS.admin)
        await garagePage.waitLoaded()

        await page.context().storageState({
            path: ADMIN_STORAGE_STATE_PATH
        })
})


setup("login as super admin and save state", async ({page})=>{
        const mainPage = new MainPage(page)

        await mainPage.navigate()
        const garagePage = await mainPage.loginAs(USERS.admin)
        await garagePage.waitLoaded()

        await page.context().storageState({
            path: SUPER_ADMIN_STORAGE_STATE_PATH
        })
})