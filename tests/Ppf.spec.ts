import { test, expect } from '@playwright/test'
import { waitForDebugger } from 'inspector';
test.setTimeout(80000);

test('PPF Homepage check', async ({ page }) => {
    await page.goto('https://www.pragmaticplay.fun')
    await page.getByText('Yes, I am 18 years or older').click();
    
     //Verifying the header componenets
    const logo = page.getByAltText('Pragmatic Play Fun Logo')
    await expect(logo).toBeVisible()
    console.log("The logo Name is: ", await logo.getAttribute('alt'))
    console.log('------------------------------------------------')
    await expect(page.getByRole('link',{name:'Click to redirect Slots'})).toBeVisible()
    await expect(page.getByRole('link',{name:'Click to reditect to Live Casino '})).toBeVisible()
    await expect(page.getByRole('link',{name:'Click to redirect Fandom'})).toBeVisible()
    await expect(page.getByLabel('Experiences', { exact: true })).toBeVisible()
    await expect(page.getByRole('link',{name:'Click to reditect to Promotions '})).toBeVisible()
    
    //Header hover checks
    const headerHover = page.locator('//header//a[@data-link="live-casino"]')
    await headerHover.hover()
    const text = await headerHover.innerText()
    console.log('Available Live Casinos are : ' + text)

    //click on the slicker and then get the no.of slides available in the homepage banner
    const slideButtons = page.getByRole('button', { name: /Go to slide/i })
    const totalSlides = await slideButtons.count();
    console.log(`Number of slides available in the HomePage Banners: ${totalSlides}`);
    console.log('------------------------------------------------')
    for(let i=0; i<totalSlides;i++){
        await slideButtons.nth(i).click();
        await page.waitForTimeout(500)
        console.log(`clicked slide ${i+1}`)
        console.log('------------------------------------------------')
    }

    //Printing the content below Banners
    let expBannerText = await page.locator('.heading.text-center').nth(0).innerText()
    console.log("Available Text under the Home banner of Experience Banner: "+ expBannerText)
    console.log('------------------------------------------------')

    //Clicking on the Experience banner button and then capturing the title and going back
    await page.getByRole('link', {name:'Discover More'}).click()
    await page.waitForTimeout(2000)
    const pageTitleForExperience = await page.title()
    console.log("The page title is: "+pageTitleForExperience)
    console.log('------------------------------------------------')
    await page.goBack()
    await page.waitForTimeout(2000)

    //Printing the content below the Experience Banner
    const expCardText = await page.locator('.heading.text-center').nth(1).innerText()
    console.log("Cards Title available: " + expCardText)
    console.log('------------------------------------------------')

    //Getting the card titles, categories and the total cards as well as the clicking by using the arrow button
    const eventCardArrowButton = page.getByRole('button', { name: 'Next slide' }).nth(0)
    while (await eventCardArrowButton.isEnabled()){
        await eventCardArrowButton.click()
        await page.waitForTimeout(200)
    }
    const expTitleTag = await page.$$('.event-title__tag')
    const expTitle = await page.$$('.event-tile__body-title')
    const cardCount = Math.min(expTitleTag.length, expTitle.length)
    for(let i=0; i<cardCount;i++){
        const expTitleTagText = (await expTitleTag[i].innerText()).trim();
        const expTitleText = (await expTitle[i].innerText()).trim()
        console.log(`The available Experiences cards are: ${i+1} = ${expTitleTagText} {${expTitleText}}`)
        console.log('------------------------------------------------')
    }

    //Getting the Text below the event cards related to the Fandom
    const fandomText = await page.locator(".heading.text-center").nth(2).innerText()
    console.log("The available text for the Fandom " + fandomText)
    console.log('------------------------------------------------')

   //Capturing the heroes names and the count of the heroes along with the slider
    const heroCardArrowButton = page.getByRole("button", { name: "Next slide" }).nth(1)
    while(await heroCardArrowButton.isEnabled()){
        await heroCardArrowButton.click()
        await page.waitForTimeout(200)
    }
    const heroName = await page.$$('div.feature-card__img[data-card-type="hero"]')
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

    // Clicking on the back arrow button
    const fandomPreviousBtn = page.getByRole('button', { name: 'Previous slide' }).nth(1)
    while(await fandomPreviousBtn.isEnabled()){
        await fandomPreviousBtn.click()
        await page.waitForTimeout(200)
    }

    const heroPageRedirection = await page.$$('.feature-card__img[data-card-type="hero"]')
    for(let i=0; i<heroPageRedirection.length; i++){
        const heroclick = page.locator('.feature-card__img[data-card-type="hero"]').nth(i)
        await heroclick.scrollIntoViewIfNeeded();
        await Promise.all([
            heroclick.click(),
            await page.locator('.layout-body').waitFor({ state: 'visible'})
        ]);
        const fandomPageTitle = await page.title()
        if(fandomPageTitle !== ""){
        console.log("The Hero Page title is - "+ fandomPageTitle)
        console.log('------------------------------------------------')
        }
        await Promise.all([
            page.goBack(),
            await page.locator('.feature-card__img[data-card-type="hero"]').first()
            .waitFor({ state: 'visible'})
        ]);

    }
    // Hero cards title available in the homepage
    const heroNames = await page.$$('.feature-card__img[data-card-type="hero"] + .feature-card__text .feature-card__text-title')
    for(let i=0; i<heroNames.length; i++)
    {
        const Title = await heroNames[i].innerText()
        console.log(`My name is ${Title}`)
        console.log('------------------------------------------------')
    }
    await page.waitForTimeout(2000)

    //Getting the Text below the Fandom cards related to the Demo
    const demoText = await page.locator('.heading.text-center').nth(3).innerText()
    console.log('The available text for the Demo : ' + demoText)

    // Number of demo games available in the Home page
    const demoNextButton = page.getByRole('button', { name: 'Next slide' }).nth(2)
    while(await demoNextButton.isEnabled()){
        demoNextButton.click()
    }

    // Getting the demo games
    const demoTitles = await page.$$('.feature-card__img[data-card-type="game-modal"]+.feature-card__text .feature-card__text-title')
    const countDemoTitles = demoTitles.length
    console.log('Number of the demo games available = ' + countDemoTitles)
    console.log('------------------------------------------------')
    for(let i=0;i<demoTitles.length;i++){
        const demoName = await demoTitles[i].innerText()
        console.log(`The Demo available  ${demoName}`)
        console.log('------------------------------------------------')
    }

    //clicking on the previous arrow button for the demo games
    const demoPreviousBtn = page.getByRole('button', { name: 'Previous slide' }).nth(2)
    while(await demoPreviousBtn.isEnabled()){
        await demoPreviousBtn.click()
    }

    // Clicking on the demo games and closing it
    const gameClick = await page.$$('//img[@data-card-type="game-modal"]')
    for(let i=0;i<gameClick.length;i++){
        const openGame = await page.locator('//img[@data-card-type="game-modal"]').nth(i)
        openGame.click()
        await page.waitForTimeout(2000)
        await page.locator('.game-modal__close-btn').click()
        await page.waitForTimeout(2000)
    
    }

    //Verifying the Discord section is available
    await expect(page.locator('a.info-card[href="https://discord.com/invite/q5d83XEx2K" ] .info-card__text-title')).toHaveText('Explore a Universe of Heroes & Games')

    //Verify the text under the discord
    await expect(page.locator('.text-card__paragraph')).toBeVisible()

    //Verify the footer and some of the components
    expect(page.locator('.footer.py-5')).toBeTruthy()
    expect(page.locator('//li[@class="footer-discover__links-item"]')).toHaveCount(5)
    const discoverList = await page.$$('//li[@class="footer-discover__links-item"]')
    for(let i=0; i<discoverList.length;i++){
        const textDiscoverList = await page.locator('//li[@class="footer-discover__links-item"]').nth(i).innerText()
        console.log('The Available list of headers in the footer are :' + textDiscoverList)
    }
    
})