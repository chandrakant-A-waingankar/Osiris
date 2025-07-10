import { Page, expect } from "@playwright/test";
import { Dashboard } from "./Dashboard";

export class Teamchat extends Dashboard
{
    teamchat_module_window = "//div[@id='gui.I#container']"
    maximize_button = '.button.max'


    constructor(page: Page)
    {
        super(page)
    }

    async verify_teamchat_module_opened()
    {
        expect(await this.page.locator(this.selectors.Dashboard.module.replace('{}','teamchat')).getAttribute('class',{timeout: 1000})).toContain('active')
        console.log("Teamchat module is opened successfully")
    }

}