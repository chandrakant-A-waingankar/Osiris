import { Page, expect, Locator } from '@playwright/test'
import { Dashboard } from './Dashboard';
import path from 'path';
import chalk from 'chalk';

export class Files_n_Docs extends Dashboard {

    heading =               (): Locator =>                  this.dashboard_iframe.locator("button h4")
    upload_button =         (): Locator =>                  this.dashboard_iframe.locator("//button[span[text()='Upload']]")
    upload_something_button = (): Locator =>                this.dashboard_iframe.locator("//button[span[text()='Upload something']]")
    folder_with_name =      (name: string): Locator =>      this.dashboard_iframe.locator(`//div[span[text()='${name}']]`)
    select_folder =         (name: string): Locator =>      this.page.locator(`//div[@id='gui.frm_select_folder#container']//div[b/span[text()='${name}']]`)
    ok_button =             (): Locator =>                  this.page.locator("input[value=OK]")        
    content_area =          (): Locator =>                  this.dashboard_iframe.locator("div.css-npln3h")
    all_items_names =       (): Locator =>                  this.dashboard_iframe.locator("div[data-window-body] div[data-item] h5")
    all_folders =           (): Locator =>                  this.dashboard_iframe.locator("#TreeSidebar_0 div>span")
    new_folder_button =     (): Locator =>                  this.page.locator("input[value='New Folder']")
    private_folder =        (): Locator =>                  this.page.locator("div[id='gui.frm_add_folder#container'] div.ico.root_private")
    name_textbox =          (): Locator =>                  this.page.locator("input[id='gui.frm_add_folder.input_name#main']")
    ok_button_in_create_new_folder = (): Locator =>         this.page.locator("input[id='gui.frm_add_folder.x_btn_ok#main']")
    file_count =            (): Locator =>                  this.dashboard_iframe.locator(".css-z1ejca span")

    constructor(page: Page) {
        super(page)
    }

    async open_folder(folder_name: string) {
        await this.folder_with_name(folder_name).first().click()
        await expect(this.heading()).toHaveText(folder_name)
        await expect(this.file_count()).toBeVisible()
        await this.wait_for_page_to_load_completely(5000)
    }

    async open_item(item_name: string) {
        await this.item(item_name).first().click({clickCount: 2})
        await expect(this.dashboard_iframe.locator("div.css-qnn1uc")).toBeHidden()
        await this.wait_for_page_to_load_completely(5000)
    }

    async select_folder_in_popup(folder_name: string) {
        await this.select_folder(folder_name).click({ timeout: 1 * 60 * 1000 })
        await this.ok_button().click()
    }

    async context_click_in_files_n_documents() {
        await this.content_area().click({ button: 'right' })
    }

    async context_click_on_folder(folder_name: string) {
        await this.folder_with_name(folder_name).click({ button: 'right' })
    }

    /**
     * This method is used to create new item via context click on Files and Documents section.
     * You just have to pass the type of Document you need to create
     * @param  item_type options - Folder | Document | Spreadsheet | Presentation |
    */
    async create_new_item_in_files_n_documents(item_type: string | "Folder" | "Document" | "Spreadsheet" | "Presentation", item_name?: string) {
        await this.context_click_in_files_n_documents()
        await this.context_option('New').hover()
        await this.sub_context_option(item_type).click()
        if (item_type == "Folder")
            return await this.create_folder(item_name)
        else if (item_type == 'Note')
            return await this.create_note(item_name)
        else
            return await this.create_doc(item_type, item_name)
    }

    /**
     * This method is used to upload a sample jpg file via filechooser
     * @returns Name of uploaded file (string)
    */
    async upload_file_in_files_n_documents(file_path?: string) {
        const filepath = file_path ? file_path : path.resolve(__dirname, '../testdata/File_n_Documents/sample1.jpg')
        const fileChooserPromise = this.page.waitForEvent('filechooser');
        await this.upload_button().click();
        const fileChooser = await fileChooserPromise;
        await fileChooser.setFiles(filepath);
        await this.page.waitForLoadState('networkidle', { timeout: 4 * 60 * 1000 })
        await this.page.waitForTimeout(500)
        console.log(chalk.green('file uploaded to Files and Documents successfully'))
        return path.basename(filepath)
    }

    /**
     * uploads multiples from test data to present working folder and return the names of uploaded files.
     * And returns array of names of files uploaded
     * @returns [] of file names
    */
    async upload_mutiple_files_in_files_n_documents() {
        const filepath = [
            Base.masterdata.Files_to_upload.sample1,
            Base.masterdata.Files_to_upload.excel
        ]
        const fileChooserPromise = this.page.waitForEvent('filechooser');
        await this.upload_button().click();
        const fileChooser = await fileChooserPromise;
        await fileChooser.setFiles(filepath);
        await this.page.waitForLoadState('networkidle', { timeout: 1 * 60 * 1000 })
        console.log(chalk.green('file uploaded to Files and Documents successfully'))
        return filepath.map(file => path.basename(file))
    }

    /**
     * This method is used to create New folder unders user's folder tree.
    */
    async create_new_folder_in_files_n_documents() {
        await this.folder_with_name('chandrakant').click()
        await this.context_click_on_folder('chandrakant')
        await this.context_option('New folder').click()
        let new_folder_name = "Test_folder_" + this.generate_uuid()
        await this.page.keyboard.type(new_folder_name)
        await this.page.keyboard.press('Enter')
        await this.wait_for_page_to_load_completely(5000)
        await expect(this.heading()).toHaveText(new_folder_name)
        console.log(chalk.green(`Folder: ${new_folder_name} created successfully`))
        return new_folder_name
    }

    /**
     * Copies the specified file to specified folder in Files & Documents module
     * @param item_name name of file that to be copied
     * @param folder_name name of folder in which the file to be pasted
    */
    async copy_to_folder(item_name: string | string[], folder_name: string) {
        if (typeof item_name == "string") {
            await this.item(item_name).click({button: 'right',delay: 1000})
        }
        else {
            await this.select_items(item_name)
            await this.item(item_name[0]).click({ button: 'right' })
        }
        await this.context_option('Copy to folder').click()
        await this.select_folder_in_popup(folder_name)
        await this.wait_for_page_to_load_completely()
        console.log("Item(s) " + item_name + " has been copied to " + folder_name + " successfully")
    }

    async copy_to_folder_by_creating_one(item_name: string | string[]) {
        if (typeof item_name == "string")
            await this.item(item_name).click({button: 'right', delay: 1000})
        else {
            await this.select_items(item_name)
            await this.item(item_name[0]).click({ button: 'right', delay: 1000 })
        }
        await this.context_option('Copy to folder').click()
        let folder_name = await this.add_new_folder_while_selecting_folder()
        await this.select_folder_in_popup(folder_name)
        console.log("Item(s) " + item_name + " has been copied to " + folder_name + " successfully")
        return folder_name
    }

    async move_to_folder(item_name: string | string[], folder_name: string) {
        if (typeof item_name == "string")
            await this.item(item_name).click({button: 'right', delay: 1000})
        else {
            await this.select_items(item_name)
            await this.item(item_name[0]).click({ button: 'right' })
        }
        await this.context_option('Move to folder').click()
        await this.select_folder_in_popup(folder_name)
        console.log("Item(s) " + item_name + " has been moved to " + folder_name + " successfully")

    }

    /**
     * This method returns a list of names of the items on the present working folder
    */
    async get_all_item_names() {
        return await this.all_items_names().allInnerTexts()
    }

    /**
     * Deletes a specific file from the present working folder
     * @param item_name Name of file to be deleted.
    */
    async delete_item(item_name: string) {
        await this.item(item_name).first().click()
        await this.item(item_name).click({ button: 'right', delay: 1000 })
        await this.context_option('Delete').click({ delay: 1000 })
        await this.confirm_Delete().click({ delay: 1000 })
        await expect(this.item(item_name)).not.toBeVisible()
        console.log("Item deleted successfully:- " + item_name)
    }

    /**
     * Deletes all the files and folders from the present working folder
    */
    async delete_all_items() {
        const all_items = await this.get_all_item_names()
        for (let item_name of all_items) {
            await this.delete_item(item_name)
        }
    }

    async delete_folder_on_left_panel(folder_name: string) {
        const folder = this.folder_with_name(folder_name).first()
        if (await folder.isVisible()) {
            await folder.click()
            await folder.click({button: 'right'})
            await this.context_option('Delete').click({delay: 1000})
            await this.wait_for_page_to_load_completely(2000)
            await this.confirm_Delete().first().click({delay: 1000})
            await expect(this.heading()).toHaveText('Documents')
            console.log(`Folder: ${folder_name} has been deleted successfully`)
        }
        else
            console.log(`Folder: ${folder_name} is not present on screen`)
    }

    async delete_all_folders_on_left_panel() {
        const excluded_folders = ["B", "C", "Favorites", "Recent files", "Dashboard", "Documents", "Upload", "Trash", "chandrakant"]
        const folder_names = await this.get_texts(this.all_folders())
        for (let folder_name of folder_names)
            excluded_folders.includes(folder_name) ? console.log(`Folder ${folder_name} is the default folder`) : await this.delete_folder_on_left_panel(folder_name)
    }

    async assert_item_to_be_visible(item_name: string) {
        await expect(this.item(item_name)).toBeVisible()
        console.log(`Expected item: ${item_name} is visible and present`)
    }

    async assert_item_not_to_be_visible(item_name: string) {
        await expect(this.item(item_name)).not.toBeVisible()
        console.log(chalk.green(`Item: ${item_name} is not visible: Success`))
    }

    async assert_folder_to_be_visible(folder_name: string) {
        await expect(this.folder_with_name(folder_name)).toBeVisible()
    }

    async assert_folder_not_to_be_visible(folder_name: string) {
        await expect(this.folder_with_name(folder_name)).not.toBeVisible()
        console.log(chalk.green(`Folder: ${folder_name} is not visible: Success`))
    }

    async add_new_folder_while_selecting_folder() {
        let new_folder_name = "Test_folder_" + this.generate_uuid()
        await this.new_folder_button().click()
        await this.private_folder().click()
        await this.name_textbox().fill(new_folder_name)
        await this.ok_button_in_create_new_folder().click()
        return new_folder_name
    }

    async create_new_folder_under_folder_on_left_panel(existing_folder_name: string) {
        await this.context_click_on_folder(existing_folder_name)
        await this.context_option('New folder').click()
        let new_folder_name = "Test_folder_"+ this.generate_uuid()
        await this.page.keyboard.type(new_folder_name)
        await this.page.keyboard.press("Enter")
        await this.wait_for_page_to_load_completely()
        await expect(this.heading()).toHaveText(new_folder_name)
        await expect(this.file_count()).toBeVisible()
        return new_folder_name 
    }

    async copy_to_folder_on_left_panel(folder_to_be_copied: string | string[], destination_folder: string) {
        if(typeof folder_to_be_copied == 'string') 
            await this.folder_with_name(folder_to_be_copied).click({button: 'right', delay: 1000})
        else {
            await this.select_folders_on_left_panel(folder_to_be_copied)
            await this.folder_with_name(folder_to_be_copied[0]).click({button: 'right', delay: 1000})
        }
        await this.context_option('Copy to folder').click()
        await this.select_folder_in_popup(destination_folder)
        console.log("Folder " + folder_to_be_copied + " is successfully copied to folder " + destination_folder)
    }

    async copy_to_folder_by_creating_one_on_left_panel(item_name: string | string[]) {
        if (typeof item_name == "string") 
            await this.folder_with_name(item_name).click({button: 'right', delay: 1000})
        else {
            await this.select_items(item_name)
            await this.folder_with_name(item_name[0]).click({ button: 'right', delay: 1000 })
        }
        await this.context_option('Copy to folder').click()
        let folder_name = await this.add_new_folder_while_selecting_folder()
        await this.select_folder_in_popup(folder_name)
        console.log("Folder(s) " + item_name + " has been copied to " + folder_name + " successfully")
        return folder_name
    }

    /**
     * This methods selects the items using CTRL and click action. It takes the array of names (of items)
     * @param items string[] : Array of item names
     * @returns Nothing
    */
    async select_items(items: string[]) {
        await this.page.keyboard.down('Control')
        for (let item of items)
            await this.item(item).click()
        await this.page.keyboard.up('Control')
    }

    async select_folders_on_left_panel(folder_names: string[]) {
        await this.page.keyboard.down('Control')
        for (let folder_name of folder_names)
            await this.folder_with_name(folder_name).click()
        await this.page.keyboard.up('Control')        
    }

}