module.exports = {

itemButton:'//button [@title="פריטים"]',
table:'(//tbody//tr)',
row1:'(//tbody//tr)[1]',
notifiButton:'//span[contains(text(), "נוטיפיקציות")]',
saveNotification:'//*[contains(text(), "שמירה")]',
sendPDF:'//*[contains(text(), "שליחת PDF")]',
sendEmail:'//*[contains(text(), "שליחת מייל")]',
el:'//input[@placeholder="בחירת מקבל ההודעה"]',
subject:'//input[@aria-label="נושא ההודעה"]',
tochen:'//*[@aria-label="עורך טקסט עשיר, editor1"]',
saveEmail:'//*[contains(text(), "שליחה")]',
pratim:'//span[contains(text(), "פרטים כללים")]',
cosmeticDetails:'//span[contains(text(), "פרטי תמרוק")]',
cosmeticDes:'//span[contains(text(), "תאור תמרוק")]',
hafaza:'//span[contains(text(), "פרטי הפצה")]',
meterials1:'//span[contains(text(), "חומרים") and not (contains(text(), "המשך"))]',
meterials2:'//span[contains(text(), "חומרים המשך")]',
cosmeticImport:'//span[contains(text(), "ייבוא תמרוק")]',
nano:'//span[contains(text(), "ננו")]',
sideEffects:'//span[contains(text(), "תופעות לוואי")]',
documents:'//span[contains(text(), "מסמכים")]',
nihul:'//span[contains(text(), "ניהול")]',
history:'//span[contains(text(), "היסטוריה")]',
addNihul:'//span[contains(text(), "הוסף")]',
typeNihul:'//*[@aria-label="הערות"]',
saveNihul:'//span[contains(text(), "שמירה")]',
sarchItemType:'//input[@id="search_itemType"]',
searchStatus:'//input[@id="search_newNotStat"]',
dialog:'//div[@role="dialog"]',
oK:'//*[contains(text(), "OK")]',
searchId:'//input[@id="search_id"]',
searchManeHeb:'//input[@id="search_nameCosmeticHeb"]',
searchManeEng:'//input[@id="search_nameCosmeticEng"]',
searchItemType:'//input[@id="search_itemType"]',
searchItemState:'//input[@id="search_newItemStat"]',
searchModifedDate:'//input[@id="search_modifedDate"]',
searchRp:'//input[@id="search_contactRPCode"]',
searchBusinessRpCode:'//input[@id="search_businessRPCode"]',
searchBusiness:'//input[@id="search_businessCode"]',
searchLastNot:'//input[@id="search_lastNotification"]',
searchNotState:'//input[@id="search_newNotStat"]',
searchState:'//input[@id="search_state"]',
infoTytle:'//*[@class="info-title"]',
OpenItem:()=>{
        web.waitForInteractable(po.notifications.itemButton)
        web.click(po.notifications.itemButton)
        web.waitForInteractable(po.notifications.sarchItemType)
        web.waitForInteractable(po.notifications.sarchItemType)
        web.waitForVisible(po.notifications.table)
        web.type(po.notifications.sarchItemType,"רגיל")
        web.waitForInteractable(po.notifications.searchStatus)
        web.type(po.notifications.searchStatus,"הושלמה")
        web.click(po.notifications.row1)
        web.click(po.notifications.notifiButton)
        web.click(po.notifications.row1)
},
UpdateNotification:()=>{
        OpenItem()
        web.waitForInteractable(po.notifications.saveNotification)
        web.click(po.notifications.saveNotification)
        log.info(web.getText(po.dealer.dialog))
        web.click(po.dealer.oK)
    },

 Search:(parameter, str)=>{
         web.click(po.notifications.itemButton)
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
    },
    UpdateNihul:()=>{
        OpenItem()
        log.info(web.getText(po.notifications.infoTytle))
        web.click(po.notifications.nihul)
        web.click(po.notifications.addNihul)
        web.type(po.notifications.typeNihul,"הערות ליחידה נוטיפיקציה ניהול 1234")
        web.click(po.notifications.saveNihul)

    },
    SendNotification:()=>{
        OpenItem()
        web.click(po.notifications.sendPDF)
        web.waitForInteractable(po.notifications.dialog)
        log.info(web.getText(po.notifications.dialog))
        web.click(po.dealer.oK)
        
    },

    SendEmail:()=>{
        OpenItem()
        web.click(po.notifications.sendEmail)
        web.type(po.notifications.el,"shifi4224@gmail.com")
        web.type(po.notifications.subject,"בדיקת שליחת מייל מאוטומציה")
        web.type(po.notifications.tochen,"תוכן בדיקת שליחת מייל מאוטומציה")
        web.click(po.notifications.saveEmail)
         web.waitForInteractable(po.notifications.dialog)
        log.info(web.getText(po.notifications.dialog))
        web.click(po.dealer.oK)
    }
}