module.exports = {
    pniyotButton:'//*[@title="פניות"]',
    searchCreatedDate:'//input[@id="search_createdDate"]',
    searchSubject:'//input[@id="search_subject"]',
    searchRequestType:'//input[@id="search_requestType"]',
    searchDescription:'//input[@id="search_description"]',
    searchContactName:'//input[@id="search_contactName"]',
    searchContactPhone:'//input[@id="search_contactPhone"]',
    searchContactEmail:'//input[@id="search_contactEmail"]',
    searchStatus:'//input[@id="search_status"]',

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