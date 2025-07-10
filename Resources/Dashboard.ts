import { test, expect, Page, Locator } from '@playwright/test'
import { FrameworkBase } from './Base'
import chalk from 'chalk'
import path from 'path'
import { promises } from 'dns'

export class Dashboard extends FrameworkBase {
    dashboard = this.selectors.Dashboard
    dashboard_iframe
    dashboard_window_iframe
    document_iframe

    constructor(page: Page) {
        super(page);
        //this.page = page;
        this.dashboard_iframe = this.page.frameLocator(this.dashboard.dashboard_iframe)
        this.dashboard_window_iframe = this.page.frameLocator(this.dashboard.dashboard_window_iframe)
        this.document_iframe = this.page.frameLocator(this.dashboard.documents_iframe)
        const product = page.getByRole('listitem').filter({ hasText: 'Product 2' });
    }

    /**
     * This method opens up the required module
     * @param module_name - options - teamchat | dashboard | mail | conference | calendar | contact | file | task | note | apps | settings
    */
    async open_module(module_name: string) {
        await expect(this.page.locator(this.dashboard.left_menu).locator(this.dashboard.module.replace('{}', module_name))).toBeVisible({ timeout: 5 * 60 * 1000 })
        await this.page.locator(this.dashboard.left_menu).locator(this.dashboard.module.replace('{}', module_name)).click()
        await this.page.waitForLoadState("domcontentloaded")
    }

    /**
     * This method is used to check whether the Dashboard is opened and is visible properly
    */
    async verify_dashboard_opened() {
        await expect(this.dashboard_iframe.locator(this.dashboard.dasboard_space)).toBeVisible({ timeout: 2 * 60 * 1000 })
    }

    /**
     * This method simply logs you out of application
    */
    async logout() {
        await this.open_module('dashboard')
        await this.page.locator(this.dashboard.profile_icon).click()
        await expect(this.page.locator(this.dashboard.settings_panel)).toBeVisible()
        await this.page.locator(this.dashboard.logout_button).click()
        await expect(this.page.locator(this.dashboard.left_menu)).not.toBeVisible({ timeout: 2 * 60 * 1000 })
        if (await this.page.locator(this.dashboard.left_menu).isHidden()) { console.log(chalk.bgGreen("User Logged out successfully")) }
    }

    /**
     * This method is used to close the side panel if its found open
    */
    async close_settings_side_panel_if_its_open() {
        await expect(this.page.locator(this.dashboard.settings_panel)).toBeVisible({ timeout: 2 * 60 * 1000 })
        await this.page.locator(this.dashboard.close_settings_panel).click({ timeout: 2 * 60 * 1000 })
        await expect(this.page.locator(this.dashboard.settings_panel)).toBeHidden({ timeout: 2 * 60 * 1000 })
    }

    /** This method is used to create new items as per requiremnet such as Email, conference, Notes, etc via New Button
     * @param item - options: mail | conference | event | note | task | word | excel | powerpoint | template | room | contact | distribution list ||
     * 
     * */
    async create_new_item(item: string) {
        await this.page.locator(this.dashboard.new_button).click()
        await expect(this.page.locator(this.dashboard.new_item_box)).toBeVisible({ timeout: 1 * 60 * 1000 })
        await this.page.locator(this.dashboard.new_item.replace('{}', item)).click({ delay: 1 })
    }

    /**
     * This method is used to perform Context click on Dashboard
    */
    async context_click_on_dashboard() {
        await expect(this.dashboard_iframe.locator(this.dashboard.navigate_right_button).first()).toBeVisible({ timeout: 2 * 60 * 1000 })
        await this.dashboard_iframe.locator(this.dashboard.navigate_right_button).first().click({ button: 'right' })
    }

    async create_note_on_dashboard() {
        const name_for_item = this.masterdata.Notes_data_for_test.Note_1.name + this.generate_uuid()
        await expect(this.dashboard_window_iframe.locator(this.selectors.Notes.Note_subject)).toBeVisible({ timeout: 3 * 60 * 1000 })
        await this.dashboard_window_iframe.locator(this.selectors.Notes.Note_subject).fill(name_for_item)
        await this.dashboard_window_iframe.locator(this.selectors.Notes.Note_body).fill(this.masterdata.Notes_data_for_test.Note_1.body + this.generate_uuid())
        await expect(this.dashboard_window_iframe.locator(this.selectors.Notes.save_icon)).toBeVisible({ timeout: 2 * 60 * 1000 })
        await this.page.locator(this.selectors.Notes.close_note).click({ delay: 1 })
        console.log(chalk.bgGreen("Note with name " + this.masterdata.Notes_data_for_test.Note_1.name + " is created successfully"))
        return name_for_item
    }

    async create_folder_on_dashboard() {
        await this.page.waitForLoadState('domcontentloaded', { timeout: 1 * 60 * 1000 })
        const name_for_item = this.masterdata.Folder_names_for_test[0] + this.generate_uuid()
        await this.page.keyboard.type(name_for_item)
        await this.page.keyboard.press('Enter')
        await expect(this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', name_for_item))).toBeVisible()
        console.log(chalk.bgGreen('Folder with name ' + name_for_item + ' created successfully'))
        return name_for_item
    }

    /**This method is used to create Documents such as Document, Presentation or Spreadsheet
     * @param item_name: options - Document | Presentation | Spreadsheet
     * @returns Name of created item (string)  
    */
    async create_doc_on_dashboard(item_type: string): Promise<string> {
        try {
            let name_for_item: string = this.masterdata.Documents_data_for_test.Document.name + this.generate_uuid()
            await expect(this.page.locator(this.selectors.Files_N_Documents.doc_icon_text)).toHaveText(item_type, { timeout: 1 * 60 * 1000 })
            await this.page.locator(this.selectors.Files_N_Documents.document_name).click()
            await this.page.keyboard.type(name_for_item)
            name_for_item += await this.page.locator(this.selectors.Common.extension).innerText()
            await this.page.locator(this.selectors.Files_N_Documents.create_button).click()
            await this.page.locator(this.selectors.Files_N_Documents.close_editor).click()
            console.log(chalk.bgGreen(item_type + " with name " + name_for_item + " is created successfully"))
            return name_for_item
        }
        catch (error) {
            console.log(chalk.bgRed("Something went wrong while creating " + item_type + "\n Please check the log for the error"))
            return ''
        }
    }

    /**
     * This Method is used to create new items on Dashboard such as folder/documents/Note from context menu
     * @param item_name: options - Folder | Document | Spreadsheet | Presentation | Note
     * @returns Name of created item (string) 
     */
    async create_new_item_from_context_menu(item_name: string): Promise<string> {
        await this.context_click_on_dashboard()
        await this.dashboard_iframe.locator(this.selectors.Common.context_option.replace('{}', 'New')).hover()
        await this.dashboard_iframe.locator(this.selectors.Common.sub_context_option.replace('{}', item_name)).click()
        if (item_name == 'Folder')
            return await this.create_folder_on_dashboard()
        else if (item_name == 'Note')
            return await this.create_note_on_dashboard()
        else
            return await this.create_doc_on_dashboard(item_name)

    }

    async delete_all_items_on_dashboard() {
        await this.open_module('dashboard')
        const all_items_names = await this.dashboard_iframe.locator(this.dashboard.all_items).evaluateAll(
            (elements_data_name) => elements_data_name.map(el => el.getAttribute('data-name')))
        for (const item_name of all_items_names) {
            try {
                if (item_name != null) {
                    await this.dashboard_iframe.locator(this.dashboard.dashboard_item.replace('{}', item_name)).click({ button: 'right', delay: 1000 })
                    //await expect(this.dashboard_iframe.locator(this.dashboard.context_option.replace('{}', 'Delete'))).toBeVisible({ timeout: 1 * 60 * 1000 })
                    await this.dashboard_iframe.locator(this.selectors.Common.context_option.replace('{}', 'Delete')).click()
                    await this.dashboard_iframe.locator(this.dashboard.confirm_Delete).click()
                    console.log(chalk.bgGreen("Item " + item_name + " has been deleted successfully"))
                }
            }
            catch (error) {
                console.log(chalk.bgRed("Something went wrong while trying to delete " + item_name + "\n Please check the log for the error"))
            }

        }
    }

    async upload_file_to_dashboard() {
        const filepath = path.resolve(__dirname, '../testdata/File_n_Documents/sample1.jpg')
        await this.context_click_on_dashboard()
        await this.dashboard_iframe.locator(this.selectors.Common.context_option.replace('{}', 'Upload File')).click()
        await this.page.locator(this.dashboard.upload_file_to_dashboard).setInputFiles(filepath)
        console.log(chalk.green('file uploaded to dashboard successfully'))
    }
}