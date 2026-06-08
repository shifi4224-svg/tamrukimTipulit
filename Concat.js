module.exports = {

concatButton:'//button [@title="אנשי קשר"]',
concatName:'//*[contains(text(), "שלום כהן")]//..//div',
tafkidim:'//*[contains(text(), "תפקידים")]//..//div',
pratim:'//*[contains(text(), "פרטים אישיים")]//..//div',
history:'//*[contains(text(), "היסטוריה")]//..//div',
email:'//input[@aria-label="דואר אלקטרוני"]',
firstName:'//input[@aria-label="שם פרטי"]',
lastName:'//input[@aria-label="שם משפחה"]',
idNamber:'//input[@aria-label="ת.ז"]',
areaNum:'//input[@aria-label="קידומת"]',
num058:'//*[contains(text(), "058")]//..//span',
telefon:'//input[@aria-label="מספר טלפון"]',
saveButton:'//*[contains(text(), "שמירה")]',
pail:'//button[@aria-checked="true"]',
noPail:'//button[@aria-checked="false"]',
pailNo:'//*[contains(text(), "פעיל") and not (contains(text(), "עסק"))]//..//..//..//div[@class="mdc-switch__track"]',
oK:'//*[contains(text(), "OK")]',
row1:'(//tbody//tr)[1]',
dialog:'//div[@role="dialog"]',
yes:'//button[text() = "כן"]',
searchContactId:'//input[@id="search_contactId"]',
searchName:'//input[@id="search_name"]',
searchEmail:'//input[@id="search_email"]',
searchPhone:'//input[@id="search_phone"]',
searchBirth:'//input[@id="search_birth"]',
searchState:'//input[@id="search_state"]',
searchCreateDate:'//input[@id="search_createdDate"]',
table:'//table',

 ConcatTable: () => {
     web.click(po.concat.concatButton)
      if(web.isVisible(po.concat.table,5000)){
            log.info("success concat")
        }
 },

    CheckPail: () => {
        web.click(po.concat.concatButton)
        web.click(po.concat.concatName)
        web.click(po.concat.tafkidim)
        web.click(po.concat.pratim)
        if(web.isVisible(po.concat.pail,5000)){
            log.info("success tafkidim")
        }
         web.click(po.concat.history)
        web.click(po.concat.pratim)
        if(web.isVisible(po.concat.pail,5000)){
            log.info("success history")
        }
    },

    CheckHistory: (area,value) => {

        web.click(po.concat.concatButton)
        if(web.isVisible(po.dealer.dialog,5000)){
            web.waitForInteractable(po.concat.yes)
            web.click(po.concat.yes)
        }
        web.setTimeout(po.oneMinuteTimeout)
        web.waitForInteractable(po.concat.row1)
        web.click(po.concat.row1)
        web.clear(area)
        web.type(area, value)
        var newName = web.getValue(area)
        var id = web.getValue(po.concat.idNamber)
        log.info('selected id: ' + id)

        web.click(po.concat.saveButton)
        web.click(po.concat.oK)

        web.click(`//tbody//div[text()="${id}"]`)
        web.click(po.concat.history)
        if(web.isVisible(`(//tbody//div[text()="${newName}"])[1]`)){
            log.info('עודכן בהצלחה ' + newName)
        }
        else{
            log.info("שגיאה")
        }
    },

    CheckHistoryPail:()=>{
        web.click(po.concat.concatButton)
        if(web.isVisible(po.dealer.dialog,5000)){
            web.waitForInteractable(po.concat.yes)
            web.click(po.concat.yes)
        }
        web.setTimeout(po.oneMinuteTimeout)
        web.waitForInteractable(po.concat.row1)
        web.click(po.concat.row1)
        web.click(po.concat.pailNo)
        var id = web.getValue(po.concat.idNamber)
        log.info('selected id: ' + id)

        web.click(po.concat.saveButton)
        web.click(po.concat.oK)

        web.click(`//tbody//div[text()="${id}"]`)
                web.click(po.concat.history)
        if(web.isVisible(`(//tbody//div[text()=2])[1]`)){
            log.info('עודכן בהצלחה פעיל לא פעיל')
        }
        else{
            log.info("שגיאה")
        }
    },

        Search:(parameter, str)=>{
         web.click(po.concat.concatButton)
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
