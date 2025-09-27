import {Page, Locator} from "@playwright/test";

export default class LeftNavigationPage {
    readonly page: Page;
    readonly leftNavigationPanel: Locator;
    readonly orangeHrmLogo: Locator;
    readonly dashboardMenu: Locator;
    readonly adminMenu: Locator;
    readonly pimMenu: Locator;
    readonly leaveMenu: Locator;
    readonly timeMenu: Locator;
    readonly recruitmentMenu: Locator;
    readonly myInfoMenu: Locator;
    readonly performanceMenu: Locator;
    readonly directoryMenu: Locator;
    readonly maintenanceMenu: Locator;
    readonly buzzMenu: Locator;

    constructor(page: Page) {
        this.page = page;
        this.orangeHrmLogo = page.getByRole('link', { name: 'client brand banner' });
        this.leftNavigationPanel = page.locator('div.oxd-sidepanel-body');
        this.dashboardMenu = page.getByRole('link', { name: 'Dashboard' });
        this.adminMenu = page.getByRole('link', { name: 'Admin' });
        this.pimMenu = page.getByRole('link', { name: 'PIM' });
        this.leaveMenu = page.getByRole('link', { name: 'Leave' });
        this.timeMenu = page.getByRole('link', { name: 'Time' });
        this.recruitmentMenu = page.getByRole('link', { name: 'Recruitment' });
        this.myInfoMenu = page.getByRole('link', { name: 'My Info' });
        this.performanceMenu = page.getByRole('link', { name: 'Performance' });
        this.directoryMenu = page.getByRole('link', { name: 'Directory' });
        this.maintenanceMenu = page.getByRole('link', { name: 'Maintenance' });
        this.buzzMenu = page.getByRole('link', { name: 'Buzz' });
    }


}
