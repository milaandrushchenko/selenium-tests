import { Builder, By, until } from 'selenium-webdriver'
import chrome from 'selenium-webdriver/chrome.js'
import { describe, it, before, after } from 'mocha'
import { expect } from 'chai'
import { LoginPage } from './pages/LoginPage.js'
import dotenv from 'dotenv'
dotenv.config()

const email = process.env.TEST_EMAIL
const password = process.env.TEST_PASSWORD

describe('Login', function () {
    this.timeout(20000)
    let driver
    let loginPage

    before(async function () {
        const service = new chrome.ServiceBuilder(
            'C:\\Program Files\\chromedriver\\chromedriver.exe',
        )

        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeService(service)
            .build()

        loginPage = new LoginPage(driver)

        await loginPage.open()
    })

    after(async function () {
        if (driver) await driver.quit()
    })

    it('should login and redirect to /upcoming', async function () {
        await loginPage.fillEmail(email)
        await loginPage.fillPassword(password)
        await loginPage.submit()

        await loginPage.waitForRedirect('/upcoming')
        const currentUrl = await driver.getCurrentUrl()
        expect(currentUrl).to.include('/upcoming')
    })
})
