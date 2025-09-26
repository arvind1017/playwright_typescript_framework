import {Page, Locator, expect} from '@playwright/test';

export default class AdminPage {
    readonly page: Page;
    readonly adminPageTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        this.adminPageTitle = page.getByRole('heading', { name: 'Admin' });
    }

    async checkAdminPageTitle() {
        await this.page.waitForURL(`${process.env.BASE_URL}/web/index.php/dashboard/index`);
        expect(this.adminPageTitle).toBeVisible();
    }


}
