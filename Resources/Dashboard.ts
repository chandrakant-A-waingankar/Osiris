import { test, expect, Page, Locator } from '@playwright/test'
import { Base } from './Base'
import chalk from 'chalk'
import path from 'path'

export class Dashboard extends Base {
    dashboard_iframe
    dashboard_window_iframe
    document_iframe
    context_menu =          (): Locator =>                  this.dashboard_iframe.locator("ul[role=menu]")
    context_option =        (option: string): Locator =>    this.dashboard_iframe.locator(`//li[contains(., '${option}')]`)
    sub_context_option =    (option: string): Locator =>    this.dashboard_iframe.locator(`//li//li[contains(., '${option}')]`)
    dasboard_space =        (): Locator =>                  this.dashboard_iframe.locator("div.react-grid-layout")
    settings_panel =        (): Locator =>                  this.page.locator("div[id='gui.frm_main.rslide.settings']")
    close_settings_panel =  (): Locator =>                  this.page.locator("div[id='gui.frm_main.rslide.settings#btn_close']")
    profile_icon =          (): Locator =>                  this.page.locator("div.menu3 div.component-avatar--image")
    logout_button =         (): Locator =>                  this.page.locator(".logout")
    left_menu =             (): Locator =>                  this.page.locator("#gui\\.frm_main\\.filter\\#scroll")
    new_button =            (): Locator =>                  this.page.locator("form[id='gui.frm_main.new']")
    new_item_box =          (): Locator =>                  this.page.locator("#gui\\.frm_new_item")
    new_item =              (item: string): Locator =>      this.page.locator(`div.item.${item}`)
    navigate_right_button = (): Locator =>                  this.dashboard_iframe.locator("div[data-dropzone='DESKTOP'] button")
    note_subject =          (): Locator =>                  this.dashboard_window_iframe.locator("input[placeholder='Note Subject']")
    note_save_icon =        (): Locator =>                  this.dashboard_window_iframe.locator("span.css-1ijurv3")
    note_close =            (): Locator =>                  this.page.locator("#gui\\.dashboard_window\\#rem")
    note_body =             (): Locator =>                  this.dashboard_window_iframe.locator("div.fr-element.fr-view")
    item =                  (item_name: string): Locator => this.dashboard_iframe.locator(`//div[@data-item and not(contains(@data-item, 'virtual')) and .//h5[normalize-space(text())='${item_name}'] or @data-name='${item_name}']`)
    dashboard_item =        (item_name: string): Locator => this.dashboard_iframe.locator(`div[data-name='${item_name}']`)
    all_dashboard_items =   (): Locator =>                  this.dashboard_iframe.locator(".react-grid-layout>div")
    document_name =         (): Locator =>                  this.page.locator("input[id='gui.gw#name']")    
    extension =             (): Locator =>                  this.page.locator("div#gui\\.gw\\#extension")
    doc_icon_text =         (): Locator =>                  this.page.locator("td[id='gui.gw#icon']>div")
    create_button =         (): Locator =>                  this.page.locator("form[id='gui.gw.x_btn_ok']")
    close_editor =          (): Locator =>                  this.page.locator("div[id='gui.doc#rem']")
    confirm_Delete =        (): Locator =>                  this.dashboard_iframe.locator("//button[span[text()='Delete']]")
    upload_element =        (): Locator =>                  this.page.locator("input[type='file'][data-parent='gui.frm_main']")

    constructor(page: Page) {
        super(page);
        this.dashboard_iframe = this.page.frameLocator("iframe[id='gui.frm_main.dashboard.frame#frame']")
        this.dashboard_window_iframe = this.page.frameLocator("//iframe[@id='gui.dashboard_window.frame#frame']")
        this.document_iframe = this.page.frameLocator("iframe[name=frameEditor']")
    }

    /**
     * This method opens up the required module
     * @param module_name - options - teamchat | dashboard | mail | conference | calendar | contact | file | task | note | apps | settings
    */
    async open_module(module_name: string) {
        await expect(this.module(module_name)).toBeVisible({ timeout: 5 * 60 * 1000 })
        await this.module(module_name).click()
        await expect(this.module(module_name)).toHaveAttribute('class', /active/, {timeout: 10 * 1000})
        await this.close_settings_side_panel_if_its_open()
        await this.wait_for_page_to_load_completely()
    }

    /**
     * This method is used to check whether the Dashboard is opened and is visible properly
    */
    async verify_dashboard_opened() {
        await expect(this.dasboard_space()).toBeVisible({ timeout: 2 * 60 * 1000 })
    }

    /**
     * This method is used to close the side panel if its found open
    */
    async close_settings_side_panel_if_its_open() {
        if (await this.settings_panel().isVisible()) {
            await this.close_settings_panel().click({ timeout: 2 * 60 * 1000 })
            await expect(this.settings_panel()).toBeHidden({ timeout: 2 * 60 * 1000 })
        }
    }

    /**
     * This method simply logs you out of application
    */
    async logout() {
        await this.open_module('dashboard')
        await this.profile_icon().click()
        await expect(this.settings_panel()).toBeVisible()
        await this.logout_button().click()
        await expect(this.left_menu()).not.toBeVisible({ timeout: 2 * 60 * 1000 })
        if (await this.left_menu().isHidden()) { console.log(chalk.green("User Logged out successfully")) }
    }


    /** 
     * This method is used to create new items as per requiremnet such as Email, conference, Notes, etc via New Button
     * @param item - options: mail | conference | event | note | task | word | excel | powerpoint | template | room | contact | distribution list ||
     * 
     * */
    async create_new_item(item: string) {
        await this.new_button().click()
        await expect(this.new_item_box()).toBeVisible({ timeout: 1 * 60 * 1000 })
        await this.new_item(item).click({ delay: 1 })
    }

    /**
     * This method is used to perform Context click on Dashboard
    */
    async context_click_on_dashboard() {
        await expect(this.navigate_right_button().first()).toBeVisible({ timeout: 2 * 60 * 1000 })
        await this.navigate_right_button().first().click({ button: 'right' })
    }

    async create_note(item_name?: string) {
        const name_for_item = item_name ? item_name : Base.masterdata.Notes_data_for_test.Note_1.name + this.generate_uuid()
        await expect(this.note_subject()).toBeVisible({ timeout: 3 * 60 * 1000 })
        await this.note_subject().fill(name_for_item)
        await expect(this.note_save_icon()).toHaveText('Saving')
        await expect(this.note_save_icon()).toHaveText('Saved')
        await this.note_body().fill(Base.masterdata.Notes_data_for_test.Note_1.body + this.generate_uuid())
        await expect(this.note_save_icon()).toHaveText('Saving')
        await expect(this.note_save_icon()).toHaveText('Saved')
        await this.note_close().click({ delay: 1 })
        console.log(chalk.green("Note with name " + Base.masterdata.Notes_data_for_test.Note_1.name + " is created successfully"))
        return name_for_item
    }

    async create_folder(item_name?: string) {
        await this.wait_for_page_to_load_completely(1 * 60 * 1000)
        const name_for_item = item_name ? item_name : Base.masterdata.Folder_names_for_test[0] + this.generate_uuid()
        await this.page.keyboard.type(name_for_item)
        await this.page.keyboard.press('Enter')
        await this.wait_for_page_to_load_completely()
        await expect(this.item(name_for_item).first()).toBeVisible()
        console.log(chalk.green('Folder with name ' + name_for_item + ' created successfully'))
        return name_for_item
    }

    /**
     * This method is used to create Documents such as Document, Presentation or Spreadsheet
     * @param item_type: options - Document | Presentation | Spreadsheet
     * @returns Name of created item (string)  
    */
    async create_doc(item_type: string, item_name?: string): Promise<string> {
        try {
            let name_for_item: string = item_name ? item_name : Base.masterdata.Documents_data_for_test.Document.name + this.generate_uuid()
            await expect(this.doc_icon_text()).toHaveText(item_type, { timeout: 1 * 60 * 1000 })
            await this.document_name().click()
            await this.page.keyboard.type(name_for_item)
            name_for_item += await this.extension().innerText()
            await this.create_button().click()
            await this.close_editor().click()
            await expect(this.item(name_for_item)).toBeVisible({timeout: 10 * 1000})
            console.log(chalk.green(item_type + " with name " + name_for_item + " is created successfully"))
            return name_for_item
        }
        catch (error) {
            console.log(chalk.bgRed("Something went wrong while creating " + item_type + "\n Please check the log for the error"))
            return ''
        }
    }

    /**
     * This Method is used to create new items on Dashboard such as folder/documents/Note from context menu
     * @param item_type: options - Folder | Document | Spreadsheet | Presentation | Note
     * @returns Name of created item (string) 
     */
    async create_new_item_from_context_menu(item_type: string): Promise<string> {
        await this.context_click_on_dashboard()
        await this.context_option('New').hover()
        await this.sub_context_option(item_type).click()
        if (item_type == 'Folder')
            return await this.create_folder()
        else if (item_type == 'Note')
            return await this.create_note()
        else
            return await this.create_doc(item_type)

    }

    async delete_all_items_on_dashboard() {
        await this.open_module('dashboard')
        const all_items_names = await this.all_dashboard_items().evaluateAll(
            (elements_data_name) => elements_data_name.map(el => el.getAttribute('data-name')))
        for (const item_name of all_items_names) {
            try {
                if (item_name != null) {
                    await this.dashboard_item(item_name).click({ button: 'right', delay: 1000 })
                    await this.context_option('Delete').click()
                    await this.confirm_Delete().click()
                    console.log(chalk.green("Item " + item_name + " has been deleted successfully"))
                }
            }
            catch (error) {
                console.log(chalk.red("Something went wrong while trying to delete " + item_name + "\n Please check the log for the error"))
            }

        }
    }

    async upload_file_to_dashboard() {
        const filepath = path.resolve(__dirname, '../testdata/File_n_Documents/sample1.jpg')
        await this.context_click_on_dashboard()
        const fileChooserPromise = this.page.waitForEvent('filechooser');
        await this.context_option('Upload File').click()
        const fileChooser = await fileChooserPromise;
        await fileChooser.setFiles(filepath);
        await this.page.waitForLoadState('networkidle', { timeout: 4 * 60 * 1000 })
        await this.page.waitForTimeout(500)
        console.log(chalk.green('file uploaded to dashboard successfully'))
        return path.basename(filepath)
    }
}