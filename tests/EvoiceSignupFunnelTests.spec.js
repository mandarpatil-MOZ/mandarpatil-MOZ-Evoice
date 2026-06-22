// @ts-check
import { test, expect } from '@playwright/test';
const { LandingPage } = require('../pages/LandingPage');
const { VerificationPage } = require('../pages/VerificationPage');
const { ChooseNumberPage } = require('../pages/ChooseNumberPage');
const { BillingInfoPage } = require('../pages/BillingInfoPage');

const { userData } = require('../testData/userData');
 

// ═══════════════════════════════════════════════════════════════════
// TESTS — Landing Page / Validation
// ═══════════════════════════════════════════════════════════════════

test.beforeEach(async ({ page }) => {  await page.context().clearCookies();});


  test('Test-1 WhenISubmitFormWithoutMandatoryDataValidationErrorsDisplayed', async ({ page }) => {

        const landingPage = new LandingPage(page);

        await landingPage.navigateDefault();
        await landingPage.verifyPageTitle();
        await landingPage.acceptCookies();
        await landingPage.triggerValidation();
        await landingPage.verifyMandatoryFieldErrors();
    });

    test('Test-2 WhenIPopulateTheFormWithMandatoryDataNextStepIsDisplayed', async ({ page }) => {

    const landingPage = new LandingPage(page);

    await landingPage.navigateDefault();
    await landingPage.acceptCookies();
    await landingPage.fillMandatoryData(userData);
    await landingPage.clickNext();
    await landingPage.verifyVerifyYouAreRealPageDisplayed();
});


// ═══════════════════════════════════════════════════════════════════
// TESTS — Order Summary / Pricing
// ═══════════════════════════════════════════════════════════════════

test('Test-3 WhenIGoToTheLandingPageForDefaultPricePlanOrderSummaryInformationIsCorrect', async ({ page }) => { 

  const landingPage = new LandingPage(page);

    await landingPage.navigateDefault();
    await landingPage.acceptCookies();
    await landingPage.fillMandatoryData(userData);
    await landingPage.clickNext();

    // Wait for next page to fully load
        await landingPage.waitForOrderSummaryPage();

    // Default should be Monthly
    await landingPage.verifyEliteMonthlyPlanSelected();

    // Change to Annual
    await landingPage.clickPlanToggle();

    await landingPage.verifyEliteAnnualPlanSelected();

    // Validate guarantee text
    await landingPage.verifyMoneyBackGuaranteeText();

});

test('Test-4 WhenIGoToTheLandingPageForLiveReceptionistProPlanOrderSummaryInformationIsCorrect', async ({ page }) => {

  const landingPage = new LandingPage(page);

    await landingPage.navigateLivePro();
    await landingPage.acceptCookies();

    // Wait for next page to fully load
    await landingPage.waitForOrderSummaryPage();

    // Verify plan name
    await expect(landingPage.planName_livePro).toHaveText('Live Receptionist Pro');

    // Verify billing cycle label is Monthly
    await expect(landingPage.monthlyChargeLabel).toBeVisible();

    // Verify monthly charge amount
    await expect(landingPage.monthlyChargeAmount).toHaveText('$499.95');

    // Verify Today's charge mirrors monthly on initial load
    await expect(landingPage.todaysChargeAmount).toHaveText('$499.95');

    // Validate guarantee text
    await landingPage.verifyMoneyBackGuaranteeText();

});

test('Test-5 WhenIGoToTheLandingPageForLiveReceptionistPlusPlanOrderSummaryInformationIsCorrect', async ({ page }) => {

  const landingPage = new LandingPage(page);

    await landingPage.navigateLivePlus();
    await landingPage.acceptCookies();

    // Wait for next page to fully load
    await landingPage.waitForOrderSummaryPage();

    // Verify plan name
    await expect(landingPage.planName_livePlus).toHaveText('Live Receptionist Plus');

    // Verify billing cycle label is Monthly
    await expect(landingPage.monthlyChargeLabel).toBeVisible();

    // Verify monthly charge amount
    await expect(landingPage.monthlyChargeAmount).toHaveText('$242.95');

    // Verify Today's charge mirrors monthly on initial load
    await expect(landingPage.todaysChargeAmount).toHaveText('$242.95');

    // Validate guarantee text
    await landingPage.verifyMoneyBackGuaranteeText();

});

test('Test-6 WhenIGoToTheLandingPageForLiveReceptionistStandardPlanOrderSummaryInformationIsCorrect', async ({ page }) => {

  const landingPage = new LandingPage(page);

    await landingPage.navigateLiveStandard();
    await landingPage.acceptCookies();

    // Wait for next page to fully load
    await landingPage.waitForOrderSummaryPage();

    // Verify plan name
    await expect(landingPage.planName_liveStd).toHaveText('Live Receptionist Standard');

    // Verify billing cycle label is Monthly
    await expect(landingPage.monthlyChargeLabel).toBeVisible();

    // Verify monthly charge amount
    await expect(landingPage.monthlyChargeAmount).toHaveText('$188.95');

    // Verify Today's charge mirrors monthly on initial load
    await expect(landingPage.todaysChargeAmount).toHaveText('$188.95');

    // Validate guarantee text
    await landingPage.verifyMoneyBackGuaranteeText();

});

test('Test-7 WhenIVerifyIamRealNextStepIsDisplayed', async ({ page }) => {

  const landingPage = new LandingPage(page);
  const verificationPage = new VerificationPage(page);

    await landingPage.navigateDefault();
    await landingPage.acceptCookies();
    await landingPage.fillMandatoryData(userData);
    await landingPage.clickNext();
    
    await verificationPage.enterPhoneNumber(userData);
    await verificationPage.sendCode();
    await verificationPage.verificationCode(userData);
    await verificationPage.clickVerify();
    await verificationPage.verifyChooseYourPhoneNumberPageDisplayed();
    
});

test('Test-8 WhenIVerifyIamRealAndResendCodeNextStepIsDisplayed', async ({ page }) => {

    const landingPage = new LandingPage(page);
    const verificationPage = new VerificationPage(page);

    await landingPage.navigateDefault();
    await landingPage.acceptCookies();
    await landingPage.fillMandatoryData(userData);
    await landingPage.clickNext();

    await verificationPage.enterPhoneNumber(userData);
    await verificationPage.sendCode();

    // Resend OTP
    await verificationPage.clickSendAgain();

    // Verify resend confirmation message
    await verificationPage.verifyResendCodeMessageDisplayed();

    // Enter new OTP and verify
    await verificationPage.verificationCode(userData);
    await verificationPage.clickVerify();

    // Verify Choose Number page displayed
    await verificationPage.verifyChooseYourPhoneNumberPageDisplayed();

});

test('Test-9 WhenIVerifyIamRealWithWrongCodeErrorsDisplayed', async ({ page }) => {

    const landingPage = new LandingPage(page);
    const verificationPage = new VerificationPage(page);

    await landingPage.navigateDefault();
    await landingPage.acceptCookies();
    await landingPage.fillMandatoryData(userData);
    await landingPage.clickNext();

    await verificationPage.enterPhoneNumber(userData);
    await verificationPage.sendCode();

    // Enter invalid OTP
    await verificationPage.enterInvalidVerificationCode(userData.WrongOTP);

    // Click Verify without waiting for navigation
    await verificationPage.clickVerify();

    // Verify error message is displayed
    await verificationPage.verifyInvalidCodeErrorDisplayed();

    // Verify user remains on SMS verification page
    await verificationPage.verifySmsVerificationPageDisplayed();

});

test.skip('Test-10 WhenIVerifyIamRealAndRequestTooManyCodesErrorsDisplayed', async ({ page }) => {

    const landingPage = new LandingPage(page);
    const verificationPage = new VerificationPage(page);

    await landingPage.navigateDefault();
    await landingPage.acceptCookies();
    await landingPage.fillMandatoryData(userData);
    await landingPage.clickNext();

    await verificationPage.enterPhoneNumber(userData);
    await verificationPage.sendCode();

    // Resend OTP until rate limit error appears
    await verificationPage.resendCodeTooManyTimes();

    // Verify rate limit error
    await verificationPage.verifyTooManyCodesErrorDisplayed();

});

test('Test-11 WhenImOnChooseNumberPageSummaryInformationIsCorrect', async ({ page }) => {

    const landingPage = new LandingPage(page);
    const verificationPage = new VerificationPage(page);
    const chooseNumberPage = new ChooseNumberPage(page);

    // Step 1: Complete account info and SMS verification
    await landingPage.navigateDefault();
    await landingPage.acceptCookies();

    await landingPage.fillMandatoryData(userData);
    await landingPage.clickNext();

    await verificationPage.enterPhoneNumber(userData);
    await verificationPage.sendCode();
    await verificationPage.verificationCode(userData);
    await verificationPage.clickVerify();

    // Verify Choose Number page displayed
    await chooseNumberPage.verifyChooseNumberPageDisplayed();

    // Step 2: Increment users to 2
    await chooseNumberPage.incrementUserCount();

    // Optional validation
    await expect(chooseNumberPage.userCountInput).toHaveValue('2');

    // Click Next
    await chooseNumberPage.clickNext();

    // Select Local Number
    await chooseNumberPage.selectLocalNumber();

    // Step 3 - 9: Verify summary information
    await chooseNumberPage.verifyOrderSummaryInformation();

});

test('Test-12 WhenImOnChooseNumberPageMoreThanFiveUsersDisplaysSalesMessage', async ({ page }) => {

    const landingPage = new LandingPage(page);
    const verificationPage = new VerificationPage(page);
    const chooseNumberPage = new ChooseNumberPage(page);

    await landingPage.navigateDefault();
    await landingPage.acceptCookies();
    await landingPage.fillMandatoryData(userData);
    await landingPage.clickNext();

    await verificationPage.enterPhoneNumber(userData);
    await verificationPage.sendCode();
    await verificationPage.verificationCode(userData);
    await verificationPage.clickVerify();

    await chooseNumberPage.verifyChooseNumberPageDisplayed();

    // Reach maximum users
    while ((await chooseNumberPage.userCountInput.inputValue()) !== '5') {
        await chooseNumberPage.incrementUserCount();
    }

    await expect(
        chooseNumberPage.userCountInput
    ).toHaveValue('5');

    await chooseNumberPage.verifySalesMessageDisplayed();
});

test('Test-14 WhenISelectTollFree800AllNumbersShouldContain855Prefix', async ({ page }) => {

    const landingPage = new LandingPage(page);
    const verificationPage = new VerificationPage(page);
    const chooseNumberPage = new ChooseNumberPage(page);

    // Step 1: Complete account info and SMS verification
    await landingPage.navigateDefault();
    await landingPage.acceptCookies();

    await landingPage.fillMandatoryData(userData);
    await landingPage.clickNext();

    await verificationPage.enterPhoneNumber(userData);
    await verificationPage.sendCode();
    await verificationPage.verificationCode(userData);
    await verificationPage.clickVerify();

    // Step 2: Increment users to 2
    await chooseNumberPage.incrementUserCount();

    await expect(
        chooseNumberPage.userCountInput
    ).toHaveValue('2');

    await chooseNumberPage.clickNext();

    // Select Local Number
    await chooseNumberPage.selectLocalNumber();

    // Step 3: Select Toll Free tab and area code 800
    await chooseNumberPage.selectTollFreeTab();
    await chooseNumberPage.selectTollFreeCode('800');

    // Step 4: Verify all displayed numbers contain 855 prefix
    await chooseNumberPage.verifyAllNumbersContainPrefix('855');

    // Step 5: Verify Refresh List link visible
    await chooseNumberPage.verifyRefreshListVisible();
});

test('Test-17 WhenISelectVanityNumberBillingInfoIsDisplayed', async ({ page }) => {

    const landingPage = new LandingPage(page);
    const verificationPage = new VerificationPage(page);
    const chooseNumberPage = new ChooseNumberPage(page);
    const billingInfoPage = new BillingInfoPage(page);

    // Step 1: Complete account info and SMS verification
    await landingPage.navigateDefault();
    await landingPage.acceptCookies();

    await landingPage.fillMandatoryData(userData);
    await landingPage.clickNext();

    await verificationPage.enterPhoneNumber(userData);
    await verificationPage.sendCode();
    await verificationPage.verificationCode(userData);
    await verificationPage.clickVerify();

    // Step 2: Increment users to 2
    await chooseNumberPage.incrementUserCount();

    await expect(
        chooseNumberPage.userCountInput
    ).toHaveValue('2');

    await chooseNumberPage.clickNext();

    // Step 3: Select Vanity Number
    await chooseNumberPage.selectVanityNumber();

    await chooseNumberPage.enterVanityNumber('QATESTT');

    await chooseNumberPage.clickVanityNext();

    // Step 4: Verify Billing Info page displayed
    await billingInfoPage.verifyBillingInfoPageDisplayed();

    // Step 5: Verify Temporary Number section
    await billingInfoPage.verifyTemporaryNumberSectionDisplayed();

    // Step 6: Verify temporary number contains vanity text
    await billingInfoPage.verifyTemporaryNumberContains('QATESTT');
});