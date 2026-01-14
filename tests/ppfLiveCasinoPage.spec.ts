import{test} from '@playwright/test'
import { goTO } from '../pages/goTo'
import { liveCasino } from '../pages/liveCasino.page'

test.describe('PPF Live Casino', () => {
    test('Verify Live Casino navigation and cards',async ({page}) => {
        const launch = new goTO(page)
        const liveCasinos = new liveCasino(page)
        await launch.open()
        await liveCasinos.openLiveCasino()
        await liveCasinos.hoverLiveCasinoMenuAndVerifyTitles()
        await liveCasinos.verifySlickerBannersClickable()
        await liveCasinos.verifyCategoryHeaderText()
        await liveCasinos.clickEachCategoryAndVerifyPageTitle()
        await liveCasinos.verifyCardsSectionHeader()
        await liveCasinos.verifyEachCardHasTitleAndDescription()
        await liveCasinos.clickEachCardAndVerifyNavigation()
    })
})