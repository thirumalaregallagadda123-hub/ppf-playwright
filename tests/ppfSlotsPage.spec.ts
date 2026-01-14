import {test} from '@playwright/test'
import { slots } from '../pages/slots'
import { goTO } from '../pages/goTo'

test('PPF Slots page',async ({page}) => {
    const slot = new slots(page)
    const launch = new goTO(page)

    await launch.open()
    await slot.slotLink()
    await slot.logSlickerClickAndCount()
    await slot.printUpcomingAndNextReleaseGames()
    await slot.clickOnUpcomingAndNextRelease()
    await slot.searchFilter()
    await slot.fatpandaGameverifyFilters()
    //await slot.clickLoadmore()
})