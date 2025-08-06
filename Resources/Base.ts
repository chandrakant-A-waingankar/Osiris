import {test, expect, Page, Locator} from '@playwright/test';
import masterdata from '../testdata/masterdata.json'
import selectorsdata from '../testdata/selectors.json'
import {v4 as uuidv4} from 'uuid'


export class Base 
{
    page: Page
    static masterdata = masterdata
    static URL: string = masterdata.URL
    static username: string = masterdata.username
    static password: string = masterdata.password
    //static selectors = selectorsdata
    username = (): Locator => this.page.locator("input[name='email-address']")
    password = (): Locator => this.page.locator("input[name='password']")
    next_button = (): Locator => this.page.locator("button[name='next']")
    pre_loader = (): Locator => this.page.locator("div[id='gui.preloader#state']")
    module = (module: string): Locator => this.page.locator(`a.${module}`)

    constructor(page: Page) {
        this.page = page        
    }

    async open_URL_and_perform_login() {
        await this.page.goto(Base.URL, {timeout: 5*60*1000})
        await this.username().fill(Base.username)
        await this.next_button().click()
        await this.password().fill(Base.password)
        await this.next_button().click()
        await expect( this.pre_loader() ).toBeVisible({timeout: 5*60*1000})
        await expect( this.pre_loader() ).toBeHidden({timeout: 5*60*1000})
        await expect(this.module('dashboard')).toBeVisible({timeout: 4*60*1000})
    }

    /**
     * returns the string containing UUID
    */
    generate_uuid(): string {
        return uuidv4()
    }

    /**
     * This method is used to suffix the file name, like (1) or (2) or (3)
     * as per the number provided.
    */
    increment_filename_by(filename: string, number: number): string {
        if (filename.includes('.')) {
            const filenameArray = filename.split(".")
            const name = filenameArray[0]
            const ext = filenameArray[1]
            return name + "(" + number + ")." + ext
        }
        else
            return filename + "(" + number + ")" ;       
    }

    async get_texts(elements: Locator) {
        return await elements.allTextContents()  
    }

    async wait_for_page_to_load_completely(timeout?: number) {
        await this.page.waitForLoadState('domcontentloaded', {timeout: timeout})
        await this.page.waitForLoadState('load', {timeout: timeout})
    }

}
