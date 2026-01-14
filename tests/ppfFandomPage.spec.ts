import{test} from '@playwright/test'
import { goTO } from '../pages/goTo'
import { fandom } from '../pages/fandom.page'

test.describe('PPF Fandom', () => {
    test('Verify Fandom page', async ({page}) => {
        const launch = new goTO(page)
        const fandomPage = new fandom(page)
        await launch.open()
        await fandomPage.fandomHeaderClick()
        await fandomPage.fandomSwiperVerification()
        await fandomPage.verifyCardDescriptionText()
        await fandomPage.verifyHeroCardsClicksAndRedirections()
        await fandomPage.verifyDesclaimerText()
    })
})