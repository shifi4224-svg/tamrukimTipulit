
module.exports = {
    //ratakButton:'//*[@title="בקשות רת''כ"]',
    searchId:'//input[@id="search_id"]',
    searchPerfumeryLicenseGlobalNumber:'//input[@id="search_perfumeryLicenseGlobalNumber"]',
    searchCreatedOn2:'//input[@id="search_createdOn2"]',
    searchPerfumeryLicenseStatusCode:'//input[@id="search_perfumeryLicenseStatusCode"]',
    searchState:'//input[@id="search_state"]',
    searchBusinessId:'//input[@id="search_businessId"]',
    searchBusinessName:'//input[@id="search_businessName"]',
    searchName:'//input[@id="search_name"]',
    searchPhoneNumber:'//input[@id="search_phoneNumber"]',
    searchCity:'//input[@id="search_city"]',
    searchNumDays:'//input[@id="search_numDays"]',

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
