module.exports = {

    userInput:'//input[@placeholder="שם משתמש"]',
    passwordInput:'//input[@placeholder="סיסמא"]',
    submitButton:'//button[@type="submit"]',

     LoginToDeaker: () => {
        web.type(po.LoginPage.userInput, env.user)
        web.type(po.LoginPage.passwordInput, env.password)
        web.click(po.LoginPage.submitButton)
    }

}
