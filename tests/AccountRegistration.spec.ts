/**
 * Tetscase to verify account registration functionality
 *
 * Tags: @account @registration @smoke
 *
 * steps:
 * 1. Navigate to the registration page
 * go to my account -> register
 * 2. Fill in the registration form with valid details
 * 3. Submit the registration form
 * 4. Verify that the account is created successfully by checking for a confirmation message
 */

import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { RegistrationPage } from "../pages/RegistrationPage";
import { TestConfig } from "../test.config";
import { RandomDataUtil } from "../utils/randomDataUtil";

let homePage: HomePage;
let registrationPage: RegistrationPage;
let config: TestConfig;

test.beforeEach(async ({ page }) => {
  const config = new TestConfig();
  await page.goto(config.appUrl); //naviagte to app url
  homePage = new HomePage(page); //create home page object
  registrationPage = new RegistrationPage(page);
});

test("Test case to register the user", async ({ page }) => {
  expect(await homePage.isHomepageExists()).toBeTruthy();
  await homePage.clickMyAccountLink();
  await page.waitForLoadState("networkidle");
  await homePage.clickRegisterLink();
  await page.waitForLoadState("networkidle");

  //   //fill in the registration page
  //   const registrationPage = new RegistrationPage(page);

  await registrationPage.setfirstname(RandomDataUtil.getFirstName());
  await registrationPage.setlastname(RandomDataUtil.getLastName());
  await registrationPage.setEmail(RandomDataUtil.EmailID());
  await registrationPage.setPhoneNumber(RandomDataUtil.enterTelephoneNumber());
  const randomPassword = RandomDataUtil.getpassword();
  await registrationPage.setPassword(randomPassword);
  await registrationPage.setConfirmPassword(randomPassword);

  await registrationPage.acceptPrivacyPolicy();
  await registrationPage.submitRegistration();

  //validate confirmation message
  const confirmationMessage = await registrationPage.getConfirmationMessage();
  expect(registrationPage.getConfirmationMessage).toContain(
    "Your Account Has Been Created!",
  );

  await page.waitForTimeout(3000);
});

test.afterEach(async ({ page }) => {
  await page.close();
});
