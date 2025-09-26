import {test} from "../fixtures/hooks-fixture";
import { expect } from "@playwright/test";

    // test.beforeEach('Before hook', async ({ page, loginPage }) => {
    //     await loginPage.gotoOrangeHrm();
    // })

    // the fixtures gotoUrl and logout will be executed before and after the test respectively 
    // which is defined instead of the beforeEach and afterEach hooks
    test("Valid Login Test", async ({ page, gotoUrl, logout }) => { 
        //await loginPage.gotoOrangeHrm();
        console.log(await page.title());
    });

    // test.afterEach('After hook', async ({ page, homePage }) => {
    //     await homePage.logOut();
    //     expect(page.url()).toBe("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    // });

