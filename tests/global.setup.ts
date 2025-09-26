import {test} from '../fixtures/common-fixture';
import { expect } from '@playwright/test';

test('global setup for auto login', async({page, loginPage, commonUtils, dashboardPage })=>{
    console.log('Executing global setup for auto login');
    await loginPage.gotoOrangeHrm();
    await loginPage.login(commonUtils.decryptData(process.env.USER_NAME!), commonUtils.decryptData(process.env.PASSWORD!));
    await page.waitForURL(`${process.env.BASE_URL}/web/index.php/dashboard/index`);
    await expect(dashboardPage.dashboardTitle).toHaveText("Dashboard");
    await page.context().storageState({ 
        path: './playwright/globalStorageState.json' 
    });
});