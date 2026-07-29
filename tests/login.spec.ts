import {test,expect}from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Deve fazer o login com sucesso', async ({page}) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto('https://bugbank.netlify.app/');
    await loginPage.fazerLogin('teste@gmail.com', 'senhateste123')
})