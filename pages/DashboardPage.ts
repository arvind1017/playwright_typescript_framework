import {expect, Page, Locator} from "@playwright/test";

export default class DashboardPage{
    readonly page: Page;
    readonly dashboardTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dashboardTitle = page.getByRole('heading', { name: 'Dashboard' });
    }


}