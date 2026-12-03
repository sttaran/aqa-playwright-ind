import { test, expect } from '@playwright/test';


test.describe("Playwright intro", ()=>{

  // test.beforeAll(()=>{
  //   console.log("BEFORE ALL")
  // })  
  
  test.beforeEach(async({page})=>{
    await page.goto('/')
  })


  test.afterEach(()=>{
    console.log("AFTER EACH")
  })

  //   test.afterAll(()=>{
  //   console.log("AFTER ALL")
  // })  

  test("should do something @smoke", async ({page})=>{
    await page.goto('https://google.com')
    await page.goto('/panel/garage')
  })

  test("should do something 2 @ololo", async ({browser})=>{
    const ctx = await browser.newContext()
    const page1 = await ctx.newPage()
    const page2 = await ctx.newPage()
  })

    test("should do something 3 @ololo", async ({page})=>{
    console.log("test 2")
  })

})


