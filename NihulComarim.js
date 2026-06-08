module.exports = {

    nihulComarim:'//button[@title="ניהול חומרים"]',
    editGirsa:'//*[contains(text(), "שמורה")]//..//..//span',
    table:'//div[@class="ngx-container"]',
    addComer:'//*[contains(text(), "חומר חדש")]//..//..//..//button',
    massad:'//input[@aria-label="מסד אירופה"]',
    cas:'//textarea[@aria-label="# CAS"]',
    ec:'//textarea[@aria-label="# EC"]',
    listComer:'//input[@aria-label="שיוך לרשימת חומרים"]',
    asurim:'//*[contains(text(), "אסורים")]//..//span',
    businessName:'//*[contains(text(), "tttt")]',
    mefiz:'//*[contains(text(), "מפיץ")]',
    

    AddChomer: () => {
        web.click(po.nihulComarim.nihulComarim)
        web.click(po.nihulComarim.editGirsa)
        web.waitForVisible(po.nihulComarim.table)
    }
//איך אפשר להכניס נתונים רבים ביחד?
    
}
