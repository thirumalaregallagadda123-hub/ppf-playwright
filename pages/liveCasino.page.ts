import { Page, expect, Locator } from "@playwright/test";
import { count } from "console";

export class liveCasino{
    readonly page : Page

    //LC Header link
    readonly lcHeader: Locator
    //HeaderBanner count
    readonly slickerBtn: Locator
    //Catergory Header text
    readonly categoryHeader: Locator
    //hover locator
    readonly hoverMenu: Locator
    //Category Locator
    readonly categoryTitles: Locator
    //Inner LC locator
    readonly lcInnerTitles: Locator
    //cards Header Text
    readonly cardsHeaderText: Locator
    //cards locator
    readonly cards: Locator
    //cards title locator
    readonly cardTitles: Locator
    //Cards description locator
    readonly cardDescriptions: Locator

    constructor(page:Page){
        this.page = page
        //Live Casino locator click
        this.lcHeader = page.getByRole("link", {name: 'Click to reditect to Live Casino '})
        //Slicker Banner count
        this.slickerBtn = page.getByRole("button", {name: /Go to slide/i})
        //Catergory Header text
        this.categoryHeader = page.locator('.col.mt-sm-4.mb-sm-2')
        //Mouse hover locator
        this.hoverMenu = page.locator('.header-menu-list-item a[data-link="live-casino"]')
        //Category titles locator
        this.categoryTitles = page.locator('p.header-menu-list-item-dropdown-list-title a[href*="live-casino"]')
        //Inner Live casinos locator
        //this.lcInnerTitles = page.locator('div.header-menu-list-item-dropdown-list-item a[href*="live-casino"]')
        this.lcInnerTitles = page.locator('.header-menu-list-item').locator('a[data-link="live-casino"]:visible')
        //Cards Header Text locator
        this.cardsHeaderText = page.locator('.pt-sm-5')
        //Cards locator
        this.cards = page.locator('a.event-tile')
        //Cards Titles
        this.cardTitles = page.locator('.event-tile__body-title')
        //Cards description
        this.cardDescriptions = page.locator('.event-tile__body-description.d-none.d-md-block')
    }
    async openLiveCasino(){
        await this.lcHeader.click()
        await expect(this.page).toHaveURL(/\/en\/live-casino\/?$/)
    }
    async hoverLiveCasinoMenuAndVerifyTitles(){
        await this.hoverMenu.hover()
        const categoryCount = await this.categoryTitles.count()
        expect(categoryCount).toBeGreaterThan(0)
        for(let i=0; i<categoryCount;i++){
            await expect(this.categoryTitles.nth(i)).toBeVisible()
        }
        const  innerCount = await this.lcInnerTitles.count()
        expect(innerCount).toBeGreaterThan(0)
    }
    async verifySlickerBannersClickable(){
        const bannerCount = await this.slickerBtn.count()
        expect(bannerCount).toBeGreaterThan(0)
        for(let i=0; i<bannerCount;i++){
            await this.slickerBtn.nth(i).click();
            await expect(
                this.page.locator('.swiper-pagination-bullet-active')).toBeVisible()
        }
    }

    async verifyCategoryHeaderText(){
        await expect(this.categoryHeader).toBeVisible()
        const text = await this.categoryHeader.textContent()
        expect(text?.length).toBeGreaterThan(0)
    }

    async clickEachCategoryAndVerifyPageTitle(){
        const categoryCards = this.page.locator('div.swiper-slide:not(.swiper-slide-duplicate) a.feature-card')
        const count = await categoryCards.count()
        expect(count).toBeGreaterThan(0)
        for(let i=0; i<count; i++){
            const catergoryName = (await categoryCards.nth(i).textContent())?.trim() || ''
            await categoryCards.nth(i).click()
            await expect(this.page).toHaveURL(/\/en\/live-casino\//)
            //await expect(this.page).toHaveTitle(new RegExp(CatergoryName, 'i'));
            await this.goBackToLiveCasino()
        }
    }

    async verifyCardsSectionHeader(){
        await expect(this.cardsHeaderText).toBeVisible()
    }

    async verifyEachCardHasTitleAndDescription(){
        const cardTitle = await this.cardTitles.count()
        expect(cardTitle).toBeGreaterThan(0)
        const cardDesc = await this.cardDescriptions.count()
        expect(cardDesc).toBeGreaterThan(0)
        for(let i=0; i< cardTitle;i++){
            const title = await this.cardTitles.nth(i).textContent()
            expect(title?.trim().length).toBeGreaterThan(0)
         }
        const descCount = await this.cardDescriptions.count()
        expect(descCount).toBeGreaterThan(0)
    }

    async clickEachCardAndVerifyNavigation(){
        const cardsClicks = await this.cards.count()
        expect(cardsClicks).toBeGreaterThan(0)
        for(let i=0; i<cardsClicks; i++){
            const card = this.cards.nth(i)
            await card.click();
            await this.page.waitForLoadState('domcontentloaded')
            await expect(this.page).not.toHaveURL(/\/live-casino\/?$/)
            await this.goBackToLiveCasino()
        }
     }
    private async goBackToLiveCasino(){
        await this.page.goBack();
        await expect(this.page).toHaveURL(/\/en\/live-casino\/?$/);
        }
}