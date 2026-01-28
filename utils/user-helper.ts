import { Page } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage';
import { LogoutPage } from '../pages/LogoutPage';

export async function registerNewUser(page: Page) {
  const regPage = new RegistrationPage(page);
  const logoutPage = new LogoutPage(page);
  
  // Define names locally so they can be returned
  const userData = {
    firstName: 'Test',
    lastName: 'User',
    username: `Ahmed_${Date.now()}`,
    password: 'Password123',
    ssn: `${Math.floor(100+Math.random()*900)}-${Math.floor(10+Math.random()*90)}-${Math.floor(1000+Math.random()*9000)}`
  };

  await regPage.goto();
  
  // Pass the full data object to your form filler
  await regPage.fillForm({ 
    ...userData,
    confirm: userData.password 
  });
  
  await regPage.submit();
  await logoutPage.logout();

  // Return the full object so assertions don't get "undefined"
  return userData; 
}