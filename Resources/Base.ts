import {test, expect, Page, Locator} from '@playwright/test';
import masterdata from '../testdata/masterdata.json'
import selectorsdata from '../testdata/selectors.json'
import {v4 as uuidv4} from 'uuid'


export class FrameworkBase 
{
    page: Page
    masterdata = masterdata
    URL: string = masterdata.URL
    username: string = masterdata.username
    password: string = masterdata.password
    selectors = selectorsdata


    constructor(page: Page)
    {
        this.page = page        
    }

    async open_URL_and_perform_login()
    {
        await this.page.goto(this.URL, {timeout: 5*60*1000})
        await this.page.fill(this.selectors.LoginPage.username, this.username)
        await this.page.click(this.selectors.LoginPage.next_button)
        await this.page.fill(this.selectors.LoginPage.password, this.password)
        await this.page.click(this.selectors.LoginPage.next_button)
        await expect(this.page.locator(this.selectors.LoginPage.pre_loader)).toBeVisible({timeout: 5*60*1000})
        await expect(this.page.locator(this.selectors.LoginPage.pre_loader)).toBeHidden({timeout: 5*60*1000})
        await expect(this.page.locator(this.selectors.Dashboard.module.replace('{}','dashboard'))).toBeVisible({timeout: 4*60*1000})
    }

    /**
     * returns the string containing UUID
    */
    generate_uuid(): string
    {
        return uuidv4()
    }

    increment_filename_by(filename: string, number: number): string
    {
        if (filename.includes('.')) {
            const filenameArray = filename.split(".")
            const name = filenameArray[0]
            const ext = filenameArray[1]
            return name +"("+number+")."+ ext
        }
        else
            return filename +"("+number+")";       
    }

    async perform_right_click_on_element(element: Locator | string, delay?: number) {
        if (typeof element == "string")
            await this.page.locator(element).click({button: 'right', delay: delay})
        else
            await element.click({button: 'right', delay: delay})
    }

    async select_all_and_right_click(elements: Locator[] | string) {
        if(typeof elements == "string") {
             
        }
    }

    async right_click(element: string, s?: string){
        if (s)
            this.page.locator(s).click()
        else
            this.page.frameLocator(element).locator('').click()
    }


    

}
