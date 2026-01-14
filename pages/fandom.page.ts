import {Page, expect, Locator} from '@playwright/test'
import path from 'path'
export class fandom{
    readonly page: Page
    //Fandom Header locator
    readonly fandomHeader: Locator
    //Swiper banner locator
    readonly swiperSlides: Locator
    readonly swiperBullets: Locator;
    readonly activeSlide: Locator;
    //Card Description locator
    readonly cardDesc: Locator
    //Hero Cards 
    readonly heroCards: Locator
    //Disclaimer text locator
    readonly disclaimerText: Locator

    constructor(page: Page){
        this.page = page
        //Header click
        this.fandomHeader = page.getByRole("link", {name:'Click to redirect Fandom'})
        //Header swiper Verification
        this.swiperSlides = page.locator('.swiper.banner-slider .swiper-slide:not(.swiper-slide-duplicate)')
        this.swiperBullets = page.locator('.swiper.banner-slider .swiper-pagination-bullet')
        this.activeSlide = page.locator('.swiper-slide-active:not(.swiper-slide-duplicate)')
        //Card Description 
        this.cardDesc = page.locator('.discover-heroes__heading')
        //Hero cards verification
        this.heroCards = page.locator('.hero-card__wrapper-title')
        //Disclaimer text verification
        this.disclaimerText = page.getByText(/These images are protected by copyright/i)
    }
    async fandomHeaderClick(){
        await this.fandomHeader.click()
        await expect(this.page).toHaveURL(/\/en\/fandom\/?$/)
    }
    async fandomSwiperVerification(){
        const slides = this.swiperSlides
        const bullets = this.swiperBullets
        const slidesCount = await slides.count()
        await expect(this.activeSlide).toBeVisible()
        await expect(this.activeSlide.locator('h2')).toBeVisible()
        await expect(this.activeSlide.locator('p')).toBeVisible()
        if(slidesCount>1){
            for(let i=0; i<slidesCount;i++){
                await bullets.nth(i).click()
                await expect(this.activeSlide).toBeVisible()
            }
        }
    }
    async verifyCardDescriptionText(){
        await expect(this.cardDesc).toBeVisible()
    }
    async verifyHeroCardsClicksAndRedirections(){
        const count = await this.heroCards.count()
        expect(count).toBeGreaterThan(5)
        if(count>0){
            for(let i=0;i<count;i++){
                await this.heroCards.nth(i).click()
                await this.page.waitForLoadState('domcontentloaded')
                await expect(this.page).toHaveURL(/\/en\/fandom\/?/)
                await this.goBackToFandom()
            }
        }
    }
    async verifyDesclaimerText(){
        await expect(this.disclaimerText).toBeVisible()

    }
    private async goBackToFandom(){
        await this.page.goBack();
        await expect(this.page).toHaveURL(/\/en\/fandom\/?$/);
        }

}