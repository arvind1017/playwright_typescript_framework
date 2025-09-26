import {test as baseTest} from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import AdminPage from "../pages/AdminPage";
import DashboardPage from "../pages/DashboardPage";
import HomePage from "../pages/HomePage";

export type PageFixtureType = { 
    loginPage: LoginPage;
    adminPage: AdminPage;
    dashboardPage: DashboardPage;
    homePage: HomePage;
};

export const test = baseTest.extend<PageFixtureType>({
    loginPage: async ({ page }, use) => {        
        await use(new LoginPage(page));
    },
    adminPage: async ({ page }, use) => {        
        await use(new AdminPage(page));
    },
    dashboardPage: async ({ page }, use) => {
        await use(new DashboardPage(page));
    },
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
});