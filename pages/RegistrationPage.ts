import { Page, Locator } from "@playwright/test";

export class RegistrationPage {
    private readonly page: Page;
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly emailInput: Locator;
    private readonly telephoneInput: Locator;
    private readonly passwordInput: Locator;
    private readonly confirmPasswordInput: Locator;
    private readonly subscribeYesRadio: Locator;
    private readonly subscribeNoRadio: Locator;
    private readonly privacyPolicyCheckbox: Locator;
    private readonly continueButton: Locator;
    private readonly msgConfirmation: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator("input[name='firstname']");
        this.lastNameInput = page.locator("input[name='lastname']");
        this.emailInput = page.locator("input[name='email']");
        this.telephoneInput = page.locator("input[name='telephone']");
        this.passwordInput = page.locator("input[name='password']");
        this.confirmPasswordInput = page.locator("input[name='confirm']");
        this.subscribeYesRadio = page.locator("input[name='newsletter'][value='1']");
        this.subscribeNoRadio = page.locator("input[name='newsletter'][value='0']");
        this.privacyPolicyCheckbox = page.locator("input[name='agree']");
        this.continueButton = page.locator("button[type='submit']");
        this.msgConfirmation = page.locator("div#content h1");
    }


    // Action methods

    /**
     * Enter the first name to register
     * @param firstName 
     */
    async setfirstname(firstName: string) {
        try {
            await this.firstNameInput.fill(firstName);
        } catch (error) {
            console.error("Error filling first name:", error);
            throw error;
        }
    }

    async setlastname(lastName: string) {
        try {
            await this.lastNameInput.fill(lastName);
        } catch (error) {
            console.error("Error filling last name:", error);
            throw error;
        }
    }


    async setEmail(email: string) {
        try {
            await this.emailInput.fill(email);
        } catch (error) {
            console.error("Error filling Email ID:", error);
            throw error;
        }
    }

    async setPhoneNumber(Telephone: string) {
        try {
            await this.telephoneInput.fill(Telephone);
        } catch (error) {
            console.error("Error fillin the phone number", error);  
            throw error;
        }
    }

    async setPassword(Password: string) {
        try {
            await this.passwordInput.fill(Password);
        } catch (error) {
            console.error("Error fillin the password", error);
            throw error;
        }
    }


    async setConfirmPassword(ConfirmPassword: string) {
        
        try {
            await this.confirmPasswordInput.fill(ConfirmPassword);
        } catch (error) {
            console.error("Error filling the confirm poassword", error);
            throw error;
            
        }
    }

    // async fillRegistrationForm(userData: { firstName: string; lastName: string; email: string; telephone: string; password: string; subscribe: boolean }) {
    //     try {
    //         await this.firstNameInput.fill(userData.firstName);
    //         await this.lastNameInput.fill(userData.lastName);
    //         await this.emailInput.fill(userData.email);
    //         await this.telephoneInput.fill(userData.telephone);
    //         await this.passwordInput.fill(userData.password);
    //         await this.confirmPasswordInput.fill(userData.password);
    //         if (userData.subscribe) {
    //             await this.subscribeYesRadio.check();
    //         } else {
    //             await this.subscribeNoRadio.check();
    //         }

    //     } catch (error) {
    //         console.error("Error filling registration form:", error);
    //         throw error;
    //     }

    // }

    async acceptPrivacyPolicy() {
        try {
            await this.privacyPolicyCheckbox.check();
        } catch (error) {
            console.error("Error accepting privacy policy:", error);
            throw error;
        }
    }

    async submitRegistration() {
        try {
            await this.continueButton.click();
        } catch (error) {
            console.error("Error submitting registration form:", error);
            throw error;
        }

    }

    async getConfirmationMessage() {
        try {
            return await this.msgConfirmation.textContent();
        } catch (error) {
            console.error("Error getting confirmation message:", error);
            throw error;
        }
    }
}