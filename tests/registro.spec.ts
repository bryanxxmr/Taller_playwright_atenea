import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/registerPage';
import TestData from '../data/testData.json';
import { before } from 'node:test';

let registerPage: RegisterPage;

test.beforeEach(async ({ page }) => {
  registerPage = new RegisterPage(page);
  await registerPage.visitarPaginaRegistro(); // Navega a la página de registro antes de cada prueba
});


test('TC1 Verificacion de elementos visuales en la pagina de registro', async ({ page }) => {
  await expect(registerPage.firstNameInput).toBeVisible(); // Verifica que el campo de nombre esté visible
  await expect(registerPage.lastNameInput).toBeVisible(); // Verifica que el campo
  await expect(registerPage.emailInput).toBeVisible(); // Verifica que el campo de correo electrónico esté visible
  await expect(registerPage.passwordInput).toBeVisible(); // Verifica que el campo de
  await expect(registerPage.registerButton).toBeVisible(); // Verifica que el botón de registrarse esté visible
  await expect(registerPage.loginButton).toBeVisible(); // Verifica que el botón de login esté visible
});

 test('TC2 Verificar que el boon Registrarse este deshabilitado al cargar la pagina', async ({ page }) => {
  await expect(registerPage.registerButton).toBeDisabled(); // Verifica que el botón de registrarse esté deshabilitado al cargar la página
}); 

test('TC3 Verificar que el boton se habilita al completar los campos obligatorios', async ({ page }) => {
  // Completa los campos obligatorios
  await registerPage.completarFormularioRegistro(TestData.usuarioValido);
  await expect(registerPage.registerButton).toBeEnabled(); // Verifica que el botón de registrarse esté habilitado
});

test('TC4 Verifica redireccionamiento a pagina de inicio de sesion al hacer clic',async({page})=>{
  await registerPage.hacerClickBotonLogin(); // Hace clic en el botón de login
  await expect(page).toHaveURL('http://localhost:3000/login');
  await page.waitForTimeout(8000)
})

test('TC5 Verifica Registro exitoso con datos validos',async({page})=>{
  test.step('Completar formulario de registro con datos válidos', async () => {
    const email = (TestData.usuarioValido.email.split('@')[0]+Date.now().toString()+'@'+TestData.usuarioValido.email.split('@')[1]); // Genera un correo único para evitar conflictos
    TestData.usuarioValido.email = email; // Modifica el correo del usuario válido para evitar conflictos
    // Completa los campos obligatorios
    await registerPage.completarYHacerClickBotonRegistro(TestData.usuarioValido);
  });
  // Completa los campos obligatorios
  await expect(page.getByText('Registro exitoso')).toBeVisible(); // Verifica que el mensaje de registro exitoso esté visible
})

test('TC6 Vertificar que un usuario no pueda registrarse con un correo ya existente',async({page})=>{
  const email = (TestData.usuarioValido.email.split('@')[0]+Date.now().toString()+'@'+TestData.usuarioValido.email.split('@')[1]); // Genera un correo único para evitar conflictos
  TestData.usuarioValido.email = email; // Modifica el correo del usuario válido para evitar conflictos
  // Completa los campos obligatorios
  await registerPage.completarYHacerClickBotonRegistro(TestData.usuarioValido);
  await expect(page.getByText('Registro exitoso')).toBeVisible(); // Verifica que el mensaje de registro exitoso esté visible
  await registerPage.visitarPaginaRegistro(); // Vuelve a la página de registro
  // Intenta registrarse nuevamente con el mismo correo
  await registerPage.completarYHacerClickBotonRegistro(TestData.usuarioValido);
  // Verifica que se muestre un mensaje de error indicando que el correo ya está en uso
  await expect(page.getByText('Email already in use')).toBeVisible();
  await expect(page.getByText('Registro exitoso')).not.toBeVisible(); // Verifica que el mensaje de registro exitoso no esté visible
})