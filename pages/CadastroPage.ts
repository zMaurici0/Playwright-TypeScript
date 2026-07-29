import {Page} from '@playwright/test';
import { Usuario } from '../helper/usuario';

export class CadastroPage{
    constructor(private page: Page){}

    async goto(link: string){
        await this.page.goto(link);
    }

    async CadastrarUsuario(usuario: Usuario){
        const cadastroForm0 = this.page.locator('form').nth(0);
        await cadastroForm0.getByRole('button', { name: 'Registrar' }).click();

        const cadastroForm = this.page.locator('form').nth(1);
        await cadastroForm.locator('input[name="email"]').fill(usuario.email);
        await cadastroForm.locator('input[name="name"]').fill(usuario.nome);
        await cadastroForm.locator('input[name="password"]').fill(usuario.senha);
        await cadastroForm.locator('input[name="passwordConfirmation"]').fill(usuario.senha);
        await cadastroForm.getByRole('button', { name: 'Cadastrar' }).click();
    }
}