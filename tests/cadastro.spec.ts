import {test, expect} from '@playwright/test';
import { CadastroPage } from '../pages/CadastroPage';

test('Deve fazer o cadastro com sucesso', async ({page}) => {
    const cadastroPage = new CadastroPage(page);

    await cadastroPage.goto('https://bugbank.netlify.app/');

    await cadastroPage.CadastrarUsuario({
        nome: 'Teste123',
        email: 'teste123@gmail.com',
        senha: 'senhateste123'
    })

    await page.waitForTimeout(10000);

})