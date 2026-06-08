module.exports = {
    sideEfectButton:'//*[@title="דיווחי תופעות לוואי"]',
    row1:'(//tbody//tr)[1]',
    createEmail:'//*[contains(text(), "שליחת מייל")]',
    send:'//*[contains(text(), "שליחה")]',
    dialog:'//div[@role="dialog"]',
    close:'//*[contains(text(), "סגור")]',
    searchSideEffectNum:'//input[@id="search_sideEffectNum"]',
    searchContactName:'//input[@id="search_contactName"]',
    searchInjuredName:'//input[@id="search_injuredName"]',
    searchBusinessName:'//input[@id="search_businessName"]',
    searchNameCosmeticHeb:'//input[@id="search_nameCosmeticHeb"]',
    searchNotificationCode:'//input[@id="search_notificationCode"]',
    searchSideEffectReportStatusDesc:'//input[@id="search_sideEffectReportStatusDesc"]',
    searchCreatedDate:'//input[@id="search_createdDate"]',
    searchCreatedBy:'//input[@id="search_createdBy"]',

    SendEmail: () => {
        web.click(po.sideEffects.sideEfectButton)
        web.click(po.sideEffects.row1)
        web.click(po.sideEffects.createEmail)
        web.click(po.sideEffects.send)
        web.click(po.sideEffects.close)

    },

        Search:(parameter, str)=>{
         web.click(po.dealer.dealerButton)
         web.waitForInteractable(parameter)
        web.type(parameter, str)
        let rowsElement = '//tbody//tr'
        let rows = web.getElementCount(rowsElement)
        log.info(rows)
        for (let x = 1; x <= rows; x++) {
            web.waitForInteractable(parameter)
            web.pause(1000)
            let v = `((${rowsElement})[${x}]//td[2])`
            log.info(web.getText(v))
            let value = web.getText(v)
            web.waitForInteractable(parameter)
            if(value.includes(str) == true){
                log.info(rowsElement[x])
            }
            else{
                log.info("!!!!!!!!!!!!!takala!!!!!!!!!!!!!")
            }
        }
        web.clear(parameter)
    }

}