import {test} from '@playwright/test'
import { homepage } from '../pages/homePage'
import { goTO } from '../pages/goTo'

test('PPF Homepage',async ({page}) => {
    const home = new homepage(page)
    const launch = new goTO(page)

    await launch.open()
    await home.verifyHeader()
    await home.mouseOverOnHeader()
    await home.clickOnSlicker()
    await home.logExperienceBannerText()
    await home.clickExperienceDiscoverAndBack()
    await home.logExperienceHeaderText()
    await home.logExperienceCards()
    await home.logFandomText()
    await home.logHeroesAndOpenPages()
    await home.logDemoSection()
    await home.verifyDiscordAndFooter()
})