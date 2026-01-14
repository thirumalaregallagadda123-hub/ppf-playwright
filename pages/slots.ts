import { Page, expect, Locator } from "@playwright/test";
import { count } from "console";

export class slots{
    readonly page : Page

    //Slot Header
    readonly slotHeader: Locator

    ////HeadBanners count
    readonly slickerBtn: Locator

    //Promotional pop-up&close locator
    readonly promotionalDemoBtn: Locator
    readonly closePromoBtn: Locator

    //Fliters
    readonly brands: Locator
    readonly fatPandaCbox: Locator
    readonly years: Locator
    readonly yearsCbox: Locator
    readonly themes: Locator
    readonly themesCbox: Locator

    //Game Status tabs
    readonly cards: Locator
    readonly upcomingbtn: Locator
    readonly nextReleasebtn: Locator
    readonly allbtn: Locator

    //Play Demo click
    readonly playDemo: Locator

    //Loadmore
    readonly loadMore: Locator

    //search
    readonly search: Locator

    constructor(page: Page){
        this.page = page

        //Slot Header locator
        this.slotHeader = page.getByRole('link', {name: 'Click to redirect Slots'})

        //Promotion Enable
        this.promotionalDemoBtn = page.locator('#slotModalCta')
        this.closePromoBtn = page.locator('#modalCloseBtn')

        //HeadBanners count
        this.slickerBtn = page.getByRole('button', { name: /Go to slide/i })

        //Filter locators
        this.brands = page.locator('#categoryFilterBtn') 
        this.fatPandaCbox = page.locator('//label[text()="Fat Panda"]')
        this.years = page.getByRole('button', {name: ' Years '})
        this.yearsCbox = page.locator('#yearFilterDropdown .checkbox label')
        this.themes = page.getByRole('button', {name: ' Themes '})
        this.themesCbox = page.locator('#themesFilterDropdown .checkbox label').getByText(' 7s ')

        //Status locator
        this.cards = page.locator('.slot-tile-col')
        this.upcomingbtn = page.locator('a.tabs-list-item-btn:has-text("Upcoming")')
        this.nextReleasebtn = page.locator('a.tabs-list-item-btn:has-text("Newest Release")')
        this.allbtn = page.locator('a.tabs-list-item-btn:has-text("All")')

        //Playdemo locator
        this.playDemo = page.locator('.slot-play-demo-cta.slot-demo-game-modal-open-cta')

        //Loadmore locator
        this.loadMore = page.getByText('           Load More          ')

        //Search locator
        this.search = page.locator('#searchInput')
    }

    async slotLink(){
        await this.slotHeader.click()
        await this.page.waitForTimeout(500)
        if(await this.promotionalDemoBtn.isVisible()){
            //await this.page.screenshot({path: 'screenhot_'+Date.now()+'_myfile_png', fullPage:true})
            console.log("Promotional pop-up is available")
            await this.promotionalDemoBtn.click()
            expect(this.closePromoBtn).toBeVisible()
            await this.closePromoBtn.click()
        }
        else{
            console.log('No Promotional pop-up is available')
        }
    }
    
    async logSlickerClickAndCount(){
        const bannerCount = await this.slickerBtn.count()
        console.log('Slot Header banners are: ' + bannerCount)
        for(let i=0; i<bannerCount;i++){
            await this.slickerBtn.nth(i).click();
            await this.page.waitForTimeout(500)
            console.log(`clicked slide ${i+1}`)
            console.log('------------------------------------------------')
        }
    }

    async printUpcomingAndNextReleaseGames(){
        const count = await this.cards.count()
        for(let i=0; i<count;i++){
            const card = this.cards.nth(i)
            const status = await card.locator('.event-tile-status__label').innerText();
            if(status.trim().toLowerCase() === 'upcoming'){
                const title = await card.locator('.event-tile__body-title').innerText();
                const releaseDate = await card.locator('.event-tile__body-date').innerText();
                console.log(`\n📌 Upcoming Game Found`);
                console.log(`🎮 Title: ${title}`);
                console.log(`📅 Release Date: ${releaseDate}`);
            }
            if(status.trim().toLowerCase() === 'newest release'){
                const title = await card.locator('.event-tile__body-title').innerText();
                const releaseDate = await card.locator('.event-tile__body-date').innerText();
                console.log(`\n📌 Next Release Game Found`);
                console.log(`🎮 Title: ${title}`);
                console.log(`📅 Release Date: ${releaseDate}`);
            } 
        }
    }

    async clickOnUpcomingAndNextRelease(){
        await this.upcomingbtn.click()
        await this.nextReleasebtn.click()
    }

    async searchFilter(){
        this.allbtn.click()
        this.search.fill('sweet bonanza')
        await this.page.waitForTimeout(200)
        this.search.clear()
    }

     async fatpandaGameverifyFilters(){
        await this.brands.click()
        await this.fatPandaCbox.check()
        await this.years.click()
        const count = await this.yearsCbox.count()
        console.log('Available Years are : ' + count)
        for(let i=0; i<Math.min(2, count); i++){
            await this.yearsCbox.nth(i).check()
        }
        await this.page.waitForTimeout(200)
        await this.themes.click()
        await this.themesCbox.check()
        await this.themes.click()
        const visibleCards = this.page.locator('.slot-tile-col:visible');
        await expect(visibleCards).toHaveCount(2);
        const gameTitles = await visibleCards.locator('.event-tile__body-title').allInnerTexts();
        console.log('Available games after the filter'+ gameTitles);
    } 

    /* async clickLoadmore(){
        const clicks = this.loadMore
        let safety = 0
        while(await clicks.isVisible && safety <30){
            await clicks.click()
            await this.page.waitForTimeout(200)
            safety++
        }
    } */

}