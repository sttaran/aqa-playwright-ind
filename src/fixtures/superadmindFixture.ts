import { test as base } from '@playwright/test';
import GaragePage from '../pageObjects/GaragePage/GaragePage';
import { SUPER_ADMIN_STORAGE_STATE_PATH } from '../constants/staorageStatePath';

type MyFixtures = {
  garagePage: GaragePage
};


export const test = base.extend<MyFixtures>({
    context:  async ({browser}, use) => {
        const ctx = await browser.newContext({
            storageState: SUPER_ADMIN_STORAGE_STATE_PATH
        })

        await use(ctx)

        await ctx.close()
    },
    garagePage: async ({page}, use) => {
        const garagePage = new GaragePage(page)
        await use(garagePage)
    }
})


export { expect } from '@playwright/test';