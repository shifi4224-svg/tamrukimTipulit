module.exports = {
    importButton:'//*[@title="ייבוא מקביל"]',
    searchReferenceNumber:'//input[@id="search_referenceNumber"]',
    searchImporterName:'//input[@id="search_importerName"]',
    searchImporterHpNumber:'//input[@id="search_importerHpNumber"]',
    searchSendDate:'//input[@id="search_sendDate"]',
    searchStatus:'//input[@id="search_status"]',
    searchComments:'//input[@id="search_comments"]',
    searchCustomsClearanceCertificate:'//input[@id="search_customsClearanceCertificate"]',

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