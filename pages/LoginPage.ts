import {Page} from '@playwright/test';

export class LoginPage {
    
    constructor(private page: Page) {}

    async goto(link: string){
        await this.page.goto(link);
    }

    async fazerLogin(email: string, password: string){
        const loginForm = this.page.locator('form').nth(0);
        await loginForm.locator('input[name="email"]').fill(email);
        await loginForm.locator('input[name="password"]').fill(password);
        await loginForm.getByRole('button', { name: 'Acessar' }).click();
    }
}