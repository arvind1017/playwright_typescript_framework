import { Page, Locator } from "@playwright/test";

export class LoginPage {
    readonly page:Page;
    readonly userNameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly forgotPasswordLink: Locator;
    readonly loginErrorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userNameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.forgotPasswordLink = page.getByText('Forgot your password?');
        this.loginErrorMessage = page.locator('.oxd-alert-content-text');
    }

    async enterUsername(username: string) {
        await this.userNameInput.fill(username);
    }

    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async clickForgotPassword() {
        await this.forgotPasswordLink.click();
    }

    /**
     * Login to the application
     * @param username 
     * @param password 
     */
    async login(username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    /**
     * Navigate to OrangeHRM demo site
     */
    async gotoOrangeHrm(){
        await this.page.goto(`${process.env.BASE_URL}/web/index.php/auth/login`);
    }

    async getErrorMessageText(): Promise<string> {
        return await this.loginErrorMessage.textContent() || '';
    }

}
