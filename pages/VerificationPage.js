const { expect } = require('@playwright/test');
const config = require('../config/config');
const { Verify } = require('node:crypto');

class VerificationPage {
    constructor(page) {
        this.page = page;

        this.PhoneNumber = page.locator('#MobileNumber');
        this.sendCodeButton = page.getByRole('button', { name: 'Send code' });
        this.sendAgainLink = page.getByRole('link', { name: 'Send again' });
        this.otpField = page.getByRole('textbox', { name: 'Enter your 6 digit' });
        this.verifyCodeButton = page.getByRole('button', { name: 'Verify' });
        this.resendCodeMessage =page.getByText('A new code has been sent to +');
        this.invalidCodeError = page.getByText('The code you have entered is invalid');
        this.tooManyCodesError = page.getByText('Too many codes. Please contact support');
    }
    
        async enterPhoneNumber(userData) {
        await this.PhoneNumber.click();
        await this.PhoneNumber.type(userData.PhoneNumber.toString(), { delay: 100 });
}
async sendCode() {
        await this.sendCodeButton.click();
       
}

async verificationCode(userData) {
        await this.otpField.fill(userData.OTP);
    }

    async clickVerify() {
        await this.verifyCodeButton.click();
    }

async verifyChooseYourPhoneNumberPageDisplayed() {

        await expect(this.page).toHaveTitle('Choose your Phone Number | eVoice');

        await expect(this.page.getByRole('button', {name: 'How Many Users Do You Need?'})).toBeVisible();

    await expect(
        this.page.getByRole('button', {name: 'Choose a Phone Number Type'}) ).toBeVisible();

}

async clickSendAgain() {
    await this.sendAgainLink.click();
}

async verifyResendCodeMessageDisplayed() {
    await expect(this.resendCodeMessage).toBeVisible();
}

async enterInvalidVerificationCode(code) {
    await this.otpField.fill(code);
}

async verifyInvalidCodeErrorDisplayed() {
    await expect(this.invalidCodeError).toBeVisible();
    await expect(this.invalidCodeError)
        .toContainText('The code you have entered is invalid');
}

async verifySmsVerificationPageDisplayed() {
    await expect(this.page).toHaveURL(/sms-verification/);

    await expect(
        this.page.getByRole('heading', {
            name: 'Verify You Are Real'
        })
    ).toBeVisible();
}

async resendCodeTooManyTimes() {

    for (let i = 0; i < 30; i++) {

        if (await this.tooManyCodesError.isVisible().catch(() => false))
            return;

        await this.sendAgainLink.click();

        await Promise.race([
            this.tooManyCodesError.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {}),
            this.page.waitForTimeout(5000)
        ]);
    }

    throw new Error('Rate limit error was not displayed.');
}

async verifyTooManyCodesErrorDisplayed() {

    await expect(this.tooManyCodesError).toBeVisible({
        timeout: 30000
    });

    await expect(this.tooManyCodesError)
        .toContainText('Too many codes. Please contact support');
}


}

module.exports = { VerificationPage };


