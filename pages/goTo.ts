import { Page, expect, Locator } from "@playwright/test";

export class goTO{
    readonly page : Page

    constructor(page:Page){
        this.page = page
    }

    //Launching the URL
    async open() {
        await this.page.goto('https://www.pragmaticplay.fun')
        await this.page.getByText('Yes, I am 18 years or older').click()
    }
}