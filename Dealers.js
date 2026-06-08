module.exports = {

dealerButton:'//button [@title="עוסקים"]',
searchId:'//input [@id="search_id"]',
searchBusinessId:'//input [@id="search_businessId"]',
searchBusinessName:'//input [@id="search_businessName"]',
searchCeo:'//input [@id="search_ceo"]',
searchCreateDate:'//input [@id="search_createdDate"]',
clali:'//span[contains(text(), "יצירת קשר")]',
concats:'//span[contains(text(), "אנשי קשר")]',
mefizim:'//span[contains(text(), "נותני שירות")]',
hazharot:'//span[contains(text(), "הצהרות")]',
iso:'//span[contains(text(), "תנאי יצור")]',
documents:'//span[contains(text(), "מסמכים")]',
nihul:'//span[contains(text(), "ניהול")]',
history:'//span[contains(text(), "היסטוריה")]',
businessName:'//input[@aria-label="שם עסק"]',
addConcat:'//*[contains(text(), "הוספת איש קשר")]',
firstName:'//input[@aria-label="שם פרטי"]',
lastName:'//input[@aria-label="שם משפחה"]',
idNum:'//input[@aria-label="ת.ז"]',
telefon1:'//*[@class="telephone-header" and contains(text(),"מספר טלפון")]//..//..//input[@placeholder="מספר טלפון"]',
telefon2:'//*[@class="telephone-header" and contains(text(),"טלפון לפרסום")]//..//..//input[@placeholder="מספר טלפון"]',
email:'//input[@aria-label="דואר אלקטרוני"]',
area1:'//*[@textkey="phoneNumber"]//..//input[@aria-label="קידומת"]',
area2:'//*[@textkey="publicationPhoneNumber"]//..//input[@aria-label="קידומת"]',
role:'//input[@aria-label="תפקיד"]',
roleNesig:'//*[contains(text(), "נציג אחראי")]//..//span',
roleMancal:'//*[contains(text(), "מנכל")]//..//span',
roleNose:'//*[contains(text(), "נושא")]//..//span',
roleOved:'//*[contains(text(), "עובד")]//..//span',
area058:'//*[contains(text(), "058")]//..//span',
saveConcat:'//*[contains(text(), "שמור")]//..//span',
saveDealer:'//*[contains(text(), "שמירה")]',
dialog:'//div[@role="dialog"]',
oK:'//*[contains(text(), "OK")]',
deletemancal:'//*[contains(text(), "מנכל")]//..//..//..//button[@class="btn-circle ng-star-inserted"]',
deleteNesig:'//*[contains(text(), "נציג")]//..//..//..//button[@class="btn-circle ng-star-inserted"]',
pailNo:'//*[contains(text(), "פעיל") and not (contains(text(), "עסק"))]//..//..//..//div[@class="mdc-switch__track"]',
pail:'//button[@aria-checked="true"]',
noPail:'//button[@aria-checked="false"]',
row1:'(//tbody//tr)[1]',
yevuan:'//*[contains(text(), "יבואן") and not (contains(text(), "נאות"))]',
yevuanNaot:'//span[contains(text(), "יבואן") and contains(text(), " נאות")]',
yazran:'//span[contains(text(), "יצרן")]',
mefiz:'//span[contains(text(), "מפיץ")]',
nasigAchrai:'//span[contains(text(), "נציג אחראי")]',
addMafiz:'//*[contains(text(), "הוספת מפיץ") ]',
selectMefiz1:'//input[@aria-label="מפיץ"]',
selectMefiz2:'//*[contains(text(), "יבואן שירי")]',
shmorMefiz:'//span[contains(text(), "שמור")]',
addAddress:'//div[@class="addRow ng-star-inserted"]',
city:'//input[@aria-label="עיר/יישוב"]',
street:'//input[@aria-label="רחוב"]',
numHouse:'//input[@aria-label="מספר בית"]',
sugAddress:'//input[@aria-label="סוג כתובת"]',
noteAddress:'//input[@aria-label="הערות לכתובת"]',
tirosh:'//*[contains(text(), "תירוש")]',
misradAddress:'//span[contains(text(), "משרד")]',
saveAddress:'//span[contains(text(), "שמור כתובת")]',
mySelfIso:'//mat-radio-button[@class="mat-mdc-radio-button col-auto row-layout mat-accent ng-star-inserted"]//*[contains(text(), "הצהרה עצמית")]',
chexboxV:'//*[@class="mat-mdc-checkbox col mat-accent ng-untouched ng-pristine ng-valid"]//*[contains(text(), "אני מצהיר כי מתקיימים")]',
noBussinesLicense:'//span[contains(text(), "לא נדרש ")]',
yesBussinesLicense:'//span[contains(text(), "ויש בידי")]',

    OpenDealer:()=>{
        web.click(po.dealer.dealerButton)
        //web.waitForVisible(po.dealer.searchCeo)
        //web.type(po.dealer.searchCeo, "שפרה")
        //web.click(po.dealer.businessNameT)
        web.type(po.dealer.searchCeo, "שפרה")
        web.waitForInteractable(po.concat.row1)
        web.click(po.dealer.row1)
    },

    AddConcat: (id,fName,lName,oneRoles) => {
        web.waitForInteractable(po.dealer.addConcat)
        web.click(po.dealer.addConcat)
        web.type(po.dealer.firstName, fName)
        web.type(po.dealer.lastName, lName)
        web.type(po.dealer.idNum, id)
        web.click(po.dealer.area1)
        web.click(po.dealer.area058)
        web.type(po.dealer.telefon1, env.telefon)
        web.click(po.dealer.area2)
        web.click(po.dealer.area058)
        web.type(po.dealer.telefon2, env.telefon)
        web.type(po.dealer.email, env.email)
        web.click(po.dealer.role)
        web.click(oneRoles)
        web.click(po.dealer.saveConcat)
        if(oneRoles == po.dealer.roleMancal){
            if(web.isVisible(po.dealer.dialog,5000)){
                log.info(web.getText(po.dealer.dialog))
                web.click(po.dealer.oK)
            }
            else{
                log.info("תקלה, נוצרו 2 מנכלים.")
            }
        }
        log.info("success")
    },

    OpenConcat:()=>{
        po.dealer.OpenDealer()
        web.click(po.dealer.concats)
        po.dealer.AddConcat('322638727','שפרה','הקר',po.dealer.roleNesig)
        web.setTimeout(po.oneMinuteTimeout)
        web.setTimeout(po.oneMinuteTimeout)
        po.dealer.AddConcat('123456782','חיים','חדד',po.dealer.roleMancal)
    },

    DeleteConcat:()=>{
        web.click(po.dealer.deletemancal)
        if(web.isVisible(po.dealer.dialog,5000)){
                log.info(web.getText(po.dealer.dialog))
                web.click(po.dealer.oK)
            }
            else{
                log.info("תקלה, נמחק מנכל.")
            }
        web.click(po.dealer.deleteNesig)
        log.info("success")
    },

    SaveDealer:()=>{
        web.click(po.dealer.saveDealer)
        log.info(web.getText(po.dealer.dialog))
        web.click(po.dealer.oK)
    },

    CheckPail:()=>{
        po.dealer.OpenDealer()
        web.click(po.dealer.concats)
        web.click(po.dealer.clali)
        if(web.isVisible(po.dealer.pail,5000)){
            log.info("success concats")
        }
        web.click(po.dealer.mefizim)
        web.click(po.dealer.clali)
        if(web.isVisible(po.dealer.pail,5000)){
            log.info("success mefizim")
        }
        web.click(po.dealer.hazharot)
        web.click(po.dealer.clali)
        if(web.isVisible(po.dealer.pail,5000)){
            log.info("success hazharot")
        }
        web.click(po.dealer.iso)
        web.click(po.dealer.clali)
        if(web.isVisible(po.dealer.pail,5000)){
            log.info("success iso")
        }
        web.click(po.dealer.documents)
        web.click(po.dealer.clali)
        if(web.isVisible(po.dealer.pail,5000)){
            log.info("success documents")
        }
        web.click(po.dealer.nihul)
        web.click(po.dealer.clali)
        if(web.isVisible(po.dealer.pail,5000)){
            log.info("success nihul")
        }
        web.click(po.dealer.history)
        web.click(po.dealer.clali)
        if(web.isVisible(po.dealer.pail,5000)){
            log.info("success history")
        }
        po.dealer.SaveDealer()
    },

    UpdateDetails:()=>{
        po.dealer.OpenDealer()
        web.clear(po.dealer.businessName)
        web.type(po.dealer.businessName, "תאוטומציה")
        /*web.clear(po.dealer.email)
        web.type(po.dealer.businessName, env.email)
        web.click(po.dealer.area1)
        web.click(po.dealer.area058)
        web.type(po.dealer.telefon1, env.telefon)*/
        web.click(po.dealer.yazran)
        web.click(po.dealer.mefiz)
        web.click(po.dealer.nasigAchrai)
        web.click(po.dealer.pailNo)
        po.dealer.SaveDealer()
        po.dealer.OpenDealer()
        web.click(po.dealer.mefizim)
        web.click(po.dealer.addMafiz)
        web.click(po.dealer.selectMefiz1)
        web.click(po.dealer.selectMefiz2)
        web.click(po.dealer.shmorMefiz)
        po.dealer.SaveDealer()

    },

    Address:()=>{
        po.dealer.OpenDealer()
        web.click(po.dealer.iso)
        web.click(po.dealer.addAddress)
        web.waitForInteractable(po.dealer.city)
        web.click(po.dealer.city)
        web.click(po.dealer.tirosh)
        web.click(po.dealer.street)
        web.click(po.dealer.tirosh)
        web.type(po.dealer.numHouse, env.houseNumber)
        web.type(po.dealer.noteAddress, "הערות")
        web.click(po.dealer.sugAddress)
        web.click(po.dealer.misradAddress)
        web.click(po.dealer.saveAddress)
        web.click(po.dealer.mySelfIso)
        web.click(po.dealer.chexboxV)
        po.dealer.SaveDealer()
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
    },

    UpdateHazhara:()=>{
        po.dealer.OpenDealer()
        web.click(po.dealer.hazharot)
        web.click(po.dealer.noBussinesLicense)
        po.dealer.SaveDealer()
        po.dealer.OpenDealer()
        web.click(po.dealer.hazharot)
        web.click(po.dealer.yesBussinesLicense)

    }
}
