import { test, expect } from '@playwright/test';


test('open', async ({ page }) => 
{

// Navigate to Automation Testing Practice

await page.goto('https://testautomationpractice.blogspot.com/');
await page.getByPlaceholder('Enter Name');
await page.getByLabel('textbox');
await page.getByTitle('Automation Testing Practice');
await page.getByRole('radio', {name: 'gender'});
await page.getByAltText('Monday');
await page.getByText('Textvalue');
await page.getByTestId('TestidValue');
await page.locator("Cssselector");

await expect(page).toHaveTitle(/Automation Testing Practice/);

// Verify page title contains "Automation Testing Practice";
});