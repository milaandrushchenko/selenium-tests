import { By, until } from 'selenium-webdriver'
import dotenv from 'dotenv'
dotenv.config()

const baseUrl = process.env.BASE_URL

export class LoginPage {
    constructor(driver) {
        this.driver = driver
        this.url = baseUrl + '/sign-in'
        this.locators = {
            email: 'input[name="email"]',
            password: 'input[name="password"]',
            submitButton: 'button[type="submit"]',
        }
    }

    async open() {
        await this.driver.get(this.url)
    }

    async fillEmail(email, timeout = 10000) {
        const emailInput = await this.driver.wait(
            until.elementLocated(By.css(this.locators.email)),
            timeout,
        )

        await emailInput.sendKeys(email)
    }

    async fillPassword(password) {
        const passwordInput = await this.driver.findElement(
            By.css(this.locators.password),
        )
        await passwordInput.sendKeys(password)
    }

    async submit() {
        const submitButton = await this.driver.findElement(
            By.css(this.locators.submitButton),
        )
        await submitButton.click()
    }

    async waitForRedirect(path, timeout = 10000) {
        await this.driver.wait(async () => {
            const url = await this.driver.getCurrentUrl()
            return url.includes(path)
        }, timeout)
    }
}
