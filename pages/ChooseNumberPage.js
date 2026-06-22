const { expect } = require('@playwright/test');

class ChooseNumberPage {

    constructor(page) {

        this.page = page;

        // User Count
        this.userCountInput = page.locator('#usersNumberInput');
        this.incrementUserButton = page.locator('#incrementBtn');
        this.decrementUserButton = page.locator('#decrementBtn');

        // Navigation
        this.nextButton = page.getByRole('button', { name: 'Next' });

        // Number Type
        this.localNumberOption = page.locator('.slider').first();

        // Page Headings
        this.userCountHeading = page.getByRole('button', {name: 'How Many Users Do You Need?'  });

        this.phoneNumberTypeHeading = page.getByRole('button', {name: 'Choose a Phone Number Type'});

        // Order Summary
        this.orderSummaryHeading = page.getByRole('heading', {name: 'Order Summary'});

        // Charges
        this.monthlyCharge = page.locator('#monthly-charge');
        this.todaysCharge = page.locator('#todays-charge');

        // Hidden Inputs
        this.planKey = page.locator('#OrderSummary_PlanKey');
        this.monthClassName = page.locator('#OrderSummary_MonthClassName');

        // Guarantee Badge
        this.moneyBackGuarantee = page.getByText('30-Day Money Back Guarantee');

        this.salesMessageHeading = page.getByText( 'Are you looking for more than 5 users?');
        this.salesMessageText = page.getByText('Talk to our sales team in order to create a custom quotation.');
        this.contactSalesButton = page.locator('#btnContacSales');

        this.tollFreeTab = page.getByRole('tab', { name: 'Toll Free' });

        this.tollFreeCode800 = page.locator('li[value="800"]');

        this.refreshListLink = page.getByRole('link', { name: /refresh list/i});
        

        // Number list displayed below area code selection
        this.availableNumbers = page.locator('.available-number, .number-list-item');

        this.vanityNumberButton = page.locator('#btnVanityNumber');

        this.vanityLettersInput = page.getByRole('textbox', { name: 'LETTERS'});

        this.vanityNextButton = page.getByRole('button', { name: 'Next'});

    }

    async incrementUserCount() {
        await this.incrementUserButton.click();
    }

    async decrementUserCount() {
        await this.decrementUserButton.click();
    }

    async clickNext() {
        await this.nextButton.click();
    }

    async selectLocalNumber() {
        await this.localNumberOption.click();
    }

    async getUserCount() {
        return Number(
            await this.userCountInput.inputValue()
        );
    }

    async verifyChooseNumberPageDisplayed() {

        await expect(this.orderSummaryHeading).toBeVisible();

        await expect(this.monthlyCharge).toBeVisible();

        await expect(this.todaysCharge).toBeVisible();
    }

    async verifyPlanKeyPresent() {

        const value = await this.planKey.inputValue();

        expect(value).not.toBe('');
    }

    async verifyBillingMode() {

        await expect(this.monthClassName)
            .toHaveValue('show-charges');
    }

    async verifyCharges() {

        const userCount = await this.getUserCount();

        // Current price per user from UI
        const monthlyChargeText = await this.monthlyCharge.textContent();

        const monthlyAmount = Number( monthlyChargeText.match(/\$(\d+(\.\d+)?)/)[1]);

        const pricePerUser = monthlyAmount / userCount;

        const expectedCharge = userCount * pricePerUser;

        const todaysChargeText = await this.todaysCharge.textContent();

        const todaysAmount = Number( todaysChargeText.match(/\$(\d+(\.\d+)?)/)[1] );

        // Monthly Charge = Users × Price Per User
        expect(monthlyAmount).toBe(expectedCharge);

        // Monthly Charge = Today's Charge
        expect(monthlyAmount).toBe(todaysAmount);
    }

    async verifyOrderSummaryInformation() {

        await this.verifyChooseNumberPageDisplayed();

        await this.verifyPlanKeyPresent();

        await this.verifyBillingMode();

        await this.verifyCharges();

        await expect(this.moneyBackGuarantee).toBeVisible();
    }

    async verifySalesMessageDisplayed() {

    await expect( this.salesMessageHeading ).toBeVisible();

    await expect( this.salesMessageText ).toBeVisible();

    await expect(this.contactSalesButton).toBeEnabled();
    }

    async selectTollFreeTab() {
    await this.tollFreeTab.click();
}

async selectTollFreeCode(code) {
    await this.page.locator(`li[value="${code}"]`).click();
}

async verifyAllNumbersContainPrefix(prefix) {

    const numbers = await this.availableNumbers.allTextContents();

    expect(numbers.length).toBeGreaterThan(0);

    for (const number of numbers) {
        expect(number).toContain(prefix);

        console.log(`Verified: ${number}`);
    }
}

async verifyRefreshListVisible() {
    await expect(this.refreshListLink).toBeVisible();
}

async selectVanityNumber() {
    await this.vanityNumberButton.click();
}

async enterVanityNumber(vanityText) {
    await this.vanityLettersInput.fill(vanityText);
}

async clickVanityNext() {
    await this.vanityNextButton.click();
}



}

module.exports = { ChooseNumberPage };