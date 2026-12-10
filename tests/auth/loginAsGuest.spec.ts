import {test, expect} from '@playwright/test'



test.describe("Auth", ()=>{
    test('login as guest', async({page})=>{
        await page.goto("/")

        // const loginBtn = page.locator('.header-link', {hasText: "Guest log in"})
        const loginBtn = page.getByText("Guest log in")
    
        await page.pause()

        await loginBtn.click()

        // const myProfileBtn = page.locator('button', {hasText: "My profile"})
        // const myProfileBtn = page.locator('button', {has: page.locator('img[alt="User photo"]')})
        const myProfileBtn = page.getByRole('button',{ name: "My profile"})

        await expect(myProfileBtn).toBeVisible()
    })


    test('check login page buttons', async({page})=>{
        await page.goto("/")

        const headerButtons = page.locator('.header-link').or(page.locator('.header_signin'))
        const buttonTextList = []

        for (const btn of await headerButtons.all()) {
            await expect(btn).toBeVisible()
            const btnText = await btn.innerText()
            buttonTextList.push(btnText)
        }


        expect(buttonTextList).toEqual([
            "Home",  
            "About",
            "Contacts",
            "Guest log in",  
            "Sign In",
        ])
    })
})