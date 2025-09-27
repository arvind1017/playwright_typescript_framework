import { test} from "../../fixtures/hooks-fixture";
import { expect } from "@playwright/test";

test.describe("Visual Tests",{tag: ['@visual'] }, () => {

    test('Visual test on the login page', {
        tag: ['@regression', '@login']
    }, async({leftNavigationPage, gotoUrl}) => {
        await expect(leftNavigationPage.orangeHrmLogo).toHaveScreenshot('orangeHrmLogo.png');
        await expect(leftNavigationPage.leftNavigationPanel).toHaveScreenshot('leftNavigationPanel.png');

    });

});