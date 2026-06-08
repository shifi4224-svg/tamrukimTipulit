module.exports = {
    mailButton:'//*[@title="הודעות דואר אלקטרוני"]',
    searchSubject:'//input[@id="search_subject"]',
    searchStatus:'//input[@id="search_status"]',
    searchCreatedDate:'//input[@id="search_createdDate"]',
    searchCreatedBy:'//input[@id="search_createdBy"]',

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