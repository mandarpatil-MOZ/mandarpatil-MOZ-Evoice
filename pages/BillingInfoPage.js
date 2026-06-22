const { expect } = require('@playwright/test');

class BillingInfoPage {

    constructor(page) {

        this.page = page;

        // Page Headings
        this.orderInformationHeading =
            page.getByRole('heading', {
                name: 'Order Information'
            });

        // Temporary Number Section
        this.temporaryNumberHeading =
            page.getByText('Your Temporary eVoice Phone Number');

        // Temporary Number Value
        this.temporaryNumber =
            page.locator('#temporaryPhoneNumber');

        // Billing Form Fields
        this.cardNumberInput =
            page.locator('#CardNumber');

        this.expiryInput =
            page.locator('#ExpirationDate');

        this.cvvInput =
            page.locator('#CVV');

        this.address1Input =
            page.locator('#Address1');

        this.address2Input =
            page.locator('#Address2');

        this.cityInput =
            page.locator('#City');

        this.zipCodeInput =
            page.locator('#ZipCode');

        this.countryDropdown =
            page.locator('#Country');

        this.stateDropdown =
            page.locator('#State');

        this.billingConsentCheckbox =
            page.locator('#BillingConsent');

        this.makePaymentButton =
            page.getByRole('button', {
                name: /make payment/i
            });
    }

    async verifyBillingInfoPageDisplayed() {

        await expect(
            this.orderInformationHeading
        ).toBeVisible();
    }

    async verifyTemporaryNumberSectionDisplayed() {

        await expect(
            this.temporaryNumberHeading
        ).toBeVisible();
    }

    async verifyTemporaryNumberContains(vanityText) {

        await expect(
            this.temporaryNumber
        ).toContainText(vanityText);
    }

    async getTemporaryNumber() {

        return (
            await this.temporaryNumber.textContent()
        ).trim();
    }

    async enterCardNumber(cardNumber) {

        await this.cardNumberInput.fill(cardNumber);
    }

    async enterExpiry(expiry) {

        await this.expiryInput.fill(expiry);
    }

    async enterCVV(cvv) {

        await this.cvvInput.fill(cvv);
    }

    async fillBillingAddress(
        address1,
        city,
        zipCode,
        country,
        state,
        address2 = ''
    ) {

        await this.address1Input.fill(address1);

        if (address2) {
            await this.address2Input.fill(address2);
        }

        await this.cityInput.fill(city);

        await this.zipCodeInput.fill(zipCode);

        await this.countryDropdown.selectOption(country);

        await this.stateDropdown.selectOption(state);
    }

    async checkConsent() {

        await this.billingConsentCheckbox.check();
    }

    async makePayment() {

        await this.makePaymentButton.click();
    }
}

module.exports = { BillingInfoPage };