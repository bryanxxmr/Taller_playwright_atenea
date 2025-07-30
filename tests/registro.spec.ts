import { test, expect } from '@playwright/test';

test('TC1 Verificacion de elementos visuales en la pagina de registro', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await expect(page.locator('input[name="firstName"]')).toBeVisible(); // Verifica que el campo de nombre esté visible
  await expect(page.locator('input[name="lastName"]')).toBeVisible(); // Verifica que el campo de apellido esté visible
  await expect(page.locator('input[name="email"]')).toBeVisible(); // Verifica que el campo de correo electrónico esté visible
  await expect(page.locator('input[name="password"]')).toBeVisible(); // Verifica que el campo de contraseña esté visible
  await expect(page.getByTestId('boton-registrarse')).toBeVisible(); // Verifica que el botón de registrarse esté visible
});
 test('TC2 Verificar que el boon Registrarse este deshabilitado al cargar la pagina', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await expect(page.getByTestId('boton-registrarse')).toBeDisabled(); // Verifica que el botón de registrarse esté deshabilitado al cargar la página
}); 

test('TC3 Verificar que el boton se habilita al completar los campos obligatorios', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.locator('input[name="firstName"]').fill('Kenny'); //Escribe en el cuadro de texto Kenny
  await page.locator('input[name="lastName"]').fill('Mendo');  //Escribe en el cuadro de texto Mendo
  await page.locator('input[name="email"]').fill('kennymendo@gmail.com');
  await page.locator('input[name="password"]').fill('123456');
  await expect(page.getByTestId('boton-registrarse')).toBeEnabled();
});

test('TC4 Verifica redireccionamiento a pagina de inicio de sesion al hacer clic',async({page})=>{
  await page.goto('http://localhost:3000/')
  await page.getByTestId('boton-login-header-signup').click()
  await expect(page).toHaveURL('http://localhost:3000/login')
  await page.waitForTimeout(8000)
})

test('TC5 Verifica Registro exitoso con datos validos',async({page})=>{
  await page.goto('http://localhost:3000/');
  await page.locator('input[name="firstName"]').fill('Kenny'); //Escribe en el cuadro de texto Kenny
  await page.locator('input[name="lastName"]').fill('Mendo');  //Escribe en el cuadro de texto Mendo
  await page.locator('input[name="email"]').fill('kennymendo'+Date.now().toString()+'@gmail.com');
  await page.locator('input[name="password"]').fill('123456');
  await page.getByTestId('boton-registrarse').click()
  await expect(page.getByText('Registro exitoso')).toBeVisible()
})

test('TC6 Vertificar que un usuario no pueda registrarse con un correo ya existente',async({page})=>{
  const correo = 'kennymendo'+Date.now().toString()+'@gmail.com'
  await page.goto('http://localhost:3000/')
  await page.locator('input[name="firstName"]').fill('Kenny')
  await page.locator('input[name="lastName"]').fill('Mendo')
  await page.locator('input[name="email"]').fill(correo)
  await page.locator('input[name="password"]').fill('123456');
  await page.getByTestId('boton-registrarse').click()
  await expect(page.getByText('Registro exitoso')).toBeVisible()
  await page.goto('http://localhost:3000/')
  await page.locator('input[name="firstName"]').fill('Kenny')
  await page.locator('input[name="lastName"]').fill('Mendo')
  await page.locator('input[name="email"]').fill(correo)
  await page.locator('input[name="password"]').fill('123456');
  await page.getByTestId('boton-registrarse').click()
  await expect(page.getByText('Email already in use')).toBeVisible()
  await expect(page.getByText('Registro exitoso')).not.toBeVisible()
})