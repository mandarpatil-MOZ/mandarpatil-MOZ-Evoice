const { expect } = require('@playwright/test');
const config = require('../config/config');

class LandingPage {
    constructor(page) {
        this.page = page;

        this.consentButton = page.getByRole('button', { name: 'I Consent' });
        this.firstName = page.getByRole('textbox', { name: 'First Name' });
        this.lastName = page.getByRole('textbox', { name: 'Last Name' });
        this.email = page.getByRole('textbox', { name: 'Email Address' });
        this.nextButton = page.getByRole('button', { name: 'Next' });

        this.firstNameError = page.getByText('Please enter your first name');
        this.lastNameError = page.getByText('Please enter your last name');
        this.emailError = page.getByText('Please enter your email');
        this.verifyReal = page.getByRole('heading', { name: 'Verify You Are Real' }); 
        this.orderSummaryHeading = page.getByRole('heading', { name: 'Order Summary' });  

        this.eliteMonthlyHeading = page.getByRole('heading', { name: 'Elite Monthly'});
        this.eliteAnnualHeading = page.getByRole('heading', {name: 'Elite Annual'});
        this.moneyBackGuaranteeText = page.getByText('30-Day Money Back Guarantee');
        
        this.planToggle = page.locator('#switch-id + span');
        this.planName = page.locator('#showplanname');
        this.planName_livePro = page.getByText('Live Receptionist Pro');
        this.planName_livePlus = page.getByText('Live Receptionist Plus');
        this.planName_liveStd = page.getByText('Live Receptionist Standard');

        this.monthlyPrice = page.getByText('1 X $14.00');
        this.annualPrice = page.getByText('1 X $144.00');

        // Locators for Live Receptionist Pro plan assertions
        this.monthlyChargeLabel = page.getByText('Monthly Charge');
        this.monthlyChargeAmount = page.locator('#monthly-charge');
        this.todaysChargeAmount = page.locator('#todays-charge');

        
        }

    async navigateDefault() {
    await this.page.goto(
        `${config.environment.baseURL}${config.environment.DefaultUrlSuffix}`
    );

    }
    async navigateLivePro() {
        await this.page.goto(
            `${config.environment.baseURL}${config.environment.LiveProUrlSuffix}`
        );

    }

    async navigateLivePlus() {
        await this.page.goto(
            `${config.environment.baseURL}${config.environment.LivePlusUrlSuffix}`
        );

    }

    async navigateLiveStandard() {
        await this.page.goto(
            `${config.environment.baseURL}${config.environment.LiveStandardUrlSuffix}`
        );

    }

    

    async acceptCookies() {
        await this.consentButton.click();
    }

    async triggerValidation() {
        await this.firstName.click();
        await this.lastName.click();
        await this.email.click();
        await this.page.locator('body').click();
        await this.nextButton.click();
    }

    async verifyPageTitle() {
        await expect(this.page).toHaveTitle('Account Info | eVoice');
    }

    async verifyMandatoryFieldErrors() {
        await expect(this.firstNameError).toBeVisible();
        await expect(this.lastNameError).toBeVisible();
        await expect(this.emailError).toBeVisible();
    }

    async fillMandatoryData(userData) {
    await this.firstName.fill(userData.firstName);
    await this.lastName.fill(userData.lastName);
    await this.email.fill(userData.email);
}
 async fillMandatoryData(userData) {
        await this.firstName.fill(userData.firstName);
        await this.lastName.fill(userData.lastName);
        await this.email.fill(userData.email);
    }

    async clickNext() {
        await this.nextButton.click();
    }

    async verifyVerifyYouAreRealPageDisplayed() {
        await expect(this.verifyReal).toBeVisible();
    }

// Methods for Order Summary / Pricing tests 
async verifyEliteMonthlyPlanSelected() {
    await expect(this.planName).toHaveText('Elite Monthly');
    await expect(this.monthlyPrice).toBeVisible();
}

async verifyEliteAnnualPlanSelected() {
    await expect(this.planName).toHaveText('Elite Annual');
    await expect(this.annualPrice).toBeVisible();
}

async clickPlanToggle() {
    await this.planToggle.click();
}

async verifyMoneyBackGuaranteeText() {
    await expect(this.moneyBackGuaranteeText)
        .toHaveText('30-Day Money Back Guarantee');
}

async waitForOrderSummaryPage() {
    await expect(this.orderSummaryHeading).toBeVisible();
}




}



module.exports = { LandingPage };