import { Page, Locator, expect } from "@playwright/test";
import { waitForDebugger } from "inspector";

export class homepage{
    readonly page: Page

    //header
    readonly logo: Locator
    readonly slotLink: Locator
    readonly lcLink: Locator
    readonly fandomLink: Locator
    readonly experienceLink: Locator
    readonly promotionLink: Locator
    
    //mouse hover on header and the slicker
    readonly headerHover: Locator
    readonly slickerBtn: Locator

    //Main experience banner
    readonly expBannerTextHeader: Locator
    readonly discoverMorebtn: Locator

    //Experience cards
    readonly expCardTextHeader: Locator
    readonly eventCardArrowButton: Locator
    // readonly expTitleTag: Locator (won't work in the constructor because it has the list of elements)
    // readonly expTitle: Locator (won't work in the constructor because it has the list of elements)

    //Fandom Section
    readonly fandomText: Locator
    readonly heroCardArrowButton: Locator
    //readonly heroName: Locator
    readonly fandomPreviousBtn: Locator
    //readonly heroPageRedirection: Locator
    //readonly heroNames: Locator

    //Demo Section
    readonly demoTextHeader: Locator
    readonly demoNextButton: Locator
    //readonly demoTitles: Locator
    readonly demoPreviousBtn: Locator
    readonly gameClick: Locator

    //Discord and the Footer
    readonly discordSection: Locator
    readonly textUnderDisSec: Locator
    readonly footerVer: Locator
    readonly footerCount: Locator
    readonly footerItems: Locator

    constructor (page: Page){
        this.page = page

        //header locator
        this.logo = page.getByAltText('Pragmatic Play Fun Logo')
        this.slotLink = page.getByRole('link',{name:'Click to redirect Slots'})
        this.lcLink = page.getByRole('link',{name:'Click to reditect to Live Casino '})
        this.fandomLink = page.getByRole('link',{name:'Click to redirect Fandom'})
        this.experienceLink = page.getByLabel('Experiences', { exact: true })
        this.promotionLink = page.getByRole('link',{name:'Click to reditect to Promotions '})
        
        //mouse hover action and slicker
        this.headerHover = page.locator('//header//a[@data-link="live-casino"]')
        this.slickerBtn = page.getByRole('button', { name: /Go to slide/i })
        
        //Main experience banner
        this.expBannerTextHeader = page.locator('.heading.text-center').nth(0)
        this.discoverMorebtn = page.getByRole('link', {name:'Discover More'})

        //Experience cards
        this.expCardTextHeader = page.locator('.heading.text-center')
        this.eventCardArrowButton = page.getByRole('button', {name: 'Next slide'}).nth(0)

        //Fandom Section
        this.fandomText = page.locator(".heading.text-center").nth(2)
        this.heroCardArrowButton = page.getByRole("button", {name: "Next slide"}).nth(1)
        this.fandomPreviousBtn = page.getByRole('button', { name: 'Previous slide' }).nth(1)

        //Demo Section
        this.demoTextHeader = page.locator('.heading.text-center').nth(3)
        this.demoNextButton = page.getByRole('button', { name: 'Next slide' })
        this.demoPreviousBtn = page.getByRole('button', { name: 'Previous slide' }).nth(2) 
        this.gameClick = page.locator('//img[@data-card-type="game-modal"]')

        //Discord and the Footer
        this.discordSection = page.locator('a.info-card[href="https://discord.com/invite/q5d83XEx2K" ] .info-card__text-title')
        this.textUnderDisSec = page.locator('.text-card__paragraph')
        this.footerVer = page.locator('.footer.py-5')
        this.footerCount = page.locator('//li[@class="footer-discover__links-item"]')
        this.footerItems = page.locator('//li[@class="footer-discover__links-item"]')
    }

    // async open() {
    //     await this.page.goto('https://www.pragmaticplay.fun')
    //     await this.page.getByText('Yes, I am 18 years or older').click()
    // }

    async verifyHeader(){
        expect(this.logo).toBeVisible
        console.log('Logo Verified', await this.logo.getAttribute('alt'))
        expect(this.slotLink).toBeVisible()
        expect(this.lcLink).toBeVisible()
        expect(this.fandomLink).toBeVisible()
        expect(this.promotionLink).toBeVisible()
    }

    async mouseOverOnHeader(){
        const mouseHover = this.headerHover
        await mouseHover.hover()
        const text = await mouseHover.innerText()
        console.log('Available Live Casinos are : ' + text)
    }

    async clickOnSlicker(){
        const totalSlides = await this.slickerBtn.count()
        console.log(`Number of slides available in the HomePage Banners: ${totalSlides}`);
        console.log('------------------------------------------------')

        for(let i=0; i<totalSlides;i++){
            await this.slickerBtn.nth(i).click();
            await this.page.waitForTimeout(500)
            console.log(`clicked slide ${i+1}`)
            console.log('------------------------------------------------')
        }
    }

    async logExperienceBannerText(){
    const expBannerText = await this.expBannerTextHeader.nth(0).innerText()
    console.log("Available Text under the Home banner of Experience Banner: "+ expBannerText)
    console.log('------------------------------------------------')
    }

    async clickExperienceDiscoverAndBack() {
        await this.discoverMorebtn.click()
        await this.page.waitForTimeout(2000)
        const pageTitleForExperience = await this.page.title()
        console.log("The page title is: "+pageTitleForExperience)
        console.log('------------------------------------------------')
        await this.page.goBack()
        await this.page.waitForTimeout(2000)
    }

    async logExperienceHeaderText(){
        const expCardText = await this.expCardTextHeader.nth(1).innerText()
        console.log("Cards Title available: " + expCardText)
        console.log('------------------------------------------------')
    }

    async logExperienceCards(){
         const nextBtn = this.eventCardArrowButton
         let safety = 0
         while(await nextBtn.isEnabled() && safety<30){
            await nextBtn.click()
            await this.page.waitForTimeout(200)
            safety++
         }

         const expTitleTag = await this.page.$$('.event-title__tag')
         const expTitle = await this.page.$$('.event-tile__body-title')
         const cardCount = Math.min(expTitleTag.length, expTitle.length)

         for(let i=0; i<cardCount;i++){
            const expTitleTagText = (await expTitleTag[i].innerText()).trim();
            const expTitleText = (await expTitle[i].innerText()).trim()
            console.log(`The available Experiences cards are: ${i+1} = ${expTitleTagText} {${expTitleText}}`)
            console.log('------------------------------------------------')
         }
    }

    async logFandomText(){
        const fandomTextHeader = this.fandomText.nth(2).innerText()
        console.log("The available text for the Fandom " + fandomTextHeader)
    console.log('------------------------------------------------')
    }

    async logHeroesAndOpenPages(){
        let safety = 0
        while(await this.heroCardArrowButton.isEnabled() && safety < 30){
            await this.heroCardArrowButton.click()
            await this.page.waitForTimeout(200)
            safety++
        }

        const heroName = await this.page.$$('div.feature-card__img[data-card-type="hero"]')
        const heroCount = await heroName.length;
        console.log("Available heroes are: " + heroCount)
        console.log('------------------------------------------------')
        for(let i=0; i<heroName.length; i++)
                  {
                     const img = await heroName[i].$('img')
                     const heroNameText = await img?.getAttribute('alt')
                     console.log(`My name is = ${heroNameText}`)
                     console.log('------------------------------------------------')
                  }
     
        safety = 0
            while(await this.fandomPreviousBtn.isEnabled() && safety < 30){
                await this.fandomPreviousBtn.click()
                await this.page.waitForTimeout(200)
                safety++
        }

        const heroPageRedirection = await this.page.locator('.feature-card__img[data-card-type="hero"]')
        const countCards = await heroPageRedirection.count()
                  for(let i=0; i<countCards; i++){
                      const heroclick = this.page.locator('.feature-card__img[data-card-type="hero"]').nth(i)
                      await heroclick.scrollIntoViewIfNeeded();
                      await Promise.all([
                          heroclick.click(),
                          await this.page.locator('.layout-body').waitFor({ state: 'visible'})
                      ]);
                      const fandomPageTitle = await this.page.title()
                      if(fandomPageTitle !== ""){
                      console.log("The Hero Page title is - "+ fandomPageTitle)
                      console.log('------------------------------------------------')
                      }
                      await Promise.all([
                          this.page.goBack(),
                          await this.page.locator('.feature-card__img[data-card-type="hero"]').first()
                          .waitFor({ state: 'visible'})
                      ]);   
    }

}

async logDemoSection(){
    const demoText = this.demoTextHeader.innerText()
    console.log('The available text for the Demo : ' + demoText)

    let safety = 0
    while(await this.demoNextButton.isEnabled() && safety < 30){
        await this.demoNextButton.click()
        await this.page.waitForTimeout(200)
        safety++
    }

    const demoTitles = await this.page.$$('.feature-card__img[data-card-type="game-modal"]+.feature-card__text .feature-card__text-title')
    const countDemoTitles = demoTitles.length
    console.log('Number of the demo games available = ' + countDemoTitles)
    console.log('------------------------------------------------')
    for(let i=0;i<demoTitles.length;i++){
        const demoName = await demoTitles[i].innerText()
        console.log(`The Demo available  ${demoName}`)
        console.log('------------------------------------------------')
    }

    safety = 0
    while(await this.demoPreviousBtn.isEnabled() && safety < 30){
        await this.demoPreviousBtn.click()
        await this.page.waitForTimeout(200)
        safety++
    }

    const gameImages = this.gameClick
    const gameCount = await gameImages.count()
    for(let i=0;i<gameCount;i++){
        const openGame = gameImages.nth(i)
        openGame.click()
        await this.page.locator('.game-modal__close-btn').waitFor({ state: 'visible' });
        await this.page.locator('.game-modal__close-btn').click()
        await this.page.waitForTimeout(500)
    
    }
}

async verifyDiscordAndFooter(){
    await expect(this.discordSection).toHaveText('Explore a Universe of Heroes & Games')
    await expect(this.textUnderDisSec).toBeVisible()
    expect(this.footerVer).toBeTruthy()
    expect(this.footerCount).toHaveCount(5)
    const discoverList = await this.footerItems.count()
    for(let i=0; i<discoverList;i++){
        const text = await this.footerItems.nth(i).innerText()
        console.log('The Available list of headers in the footer are :' + text)
    }

}

}