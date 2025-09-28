import {test} from "../../fixtures/hooks-fixture";
import { expect } from "@playwright/test";  
import logindata from "../../data/ui-data/login_data.json";


test.describe("Login Tests",{tag: ['@login'] }, () => {

    // test.beforeEach('Before hook', async ({ page, loginPage }) => {
    //     await loginPage.gotoOrangeHrm();
    // })

    // the fixtures gotoUrl and logout will be executed before and after the test respectively 
    // which is defined instead of the beforeEach and afterEach hooks
    test("Login with valid username and password",{
        tag: ['@smoke'],
        annotation: {
            type: 'ISSUE-123',
            description: 'Login with valid username and password',
        }
    }, async ({ page, gotoUrl}) => { 
        //await loginPage.gotoOrangeHrm();
        console.log(await page.title());
    });

    // test.afterEach('After hook', async ({ page, homePage }) => {
    //     await homePage.logOut();
    //     expect(page.url()).toBe("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    // });

    // for invalid scenarios, set the storage statis to blank so that the user is not logged in before the test
    test.use({ storageState: {
        cookies: [], origins: []
    } });

    test('Invalid username and valid password',{
        tag: ['@smoke', '@loginNegative', '@regression'],
        annotation: [{ type: 'Test_Case_ID', description: 'Test case id place holder'},
            {type: "Any comment about the test", description: "Any comment about the test"},]
        }, async({gotoUrl, loginPage, commonUtils}) =>{
        await loginPage.login(logindata.wrong_username, commonUtils.decryptData(process.env.PASSWORD!));
        expect(await loginPage.loginErrorMessage).toBeVisible();
        expect(await loginPage.getErrorMessageText()).toBe(logindata.invalid_error_message);
    }); 

    test('Invalid password', {
        tag: ['@loginNegative', '@regression'],
        annotation: {
            type: 'ISSUE-123',
            description: 'Login with valid username and password',
        }
        }, async({gotoUrl, loginPage, commonUtils}) =>{
        await loginPage.login(commonUtils.decryptData(process.env.USER_NAME!), logindata.wrong_password);
        expect(await loginPage.loginErrorMessage).toBeVisible();
        expect(await loginPage.getErrorMessageText()).toBe(logindata.invalid_error_message);
    });

    test('Invalid username and password', {
        tag: ['@loginNegative', '@regression']
        }, async({gotoUrl, loginPage}) =>{
        await loginPage.login(logindata.wrong_username, logindata.wrong_password);
        expect(await loginPage.loginErrorMessage).toBeVisible();
        expect(await loginPage.getErrorMessageText()).toBe(logindata.invalid_error_message);
    })

});