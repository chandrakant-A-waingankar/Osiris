import { Page, expect } from '@playwright/test'
import { Dashboard } from './Dashboard';
import path from 'path';
import chalk from 'chalk';

export class Files_n_Docs extends Dashboard {
    constructor(page: Page) {
        super(page)
    }

    async open_folder(folder_name: string) {
        await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.folder_with_name.replace('{}', folder_name)).click()
    }

    async select_folder(folder_name: string) {
        await this.page.locator(this.selectors.Files_N_Documents.select_folder.replace('{}', folder_name)).click({ timeout: 1 * 60 * 1000 })
        await this.page.locator(this.selectors.Files_N_Documents.ok_button).click()
    }

    async context_click_in_files_n_documents() {
        await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.content_area).click({ button: 'right' })
    }

    async context_click_on_folder(folder_name: string) {
        await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.folder_with_name.replace('{}', folder_name)).click({ button: 'right' })
    }

    /**
     * This method is used to create new item via context click on Files and Documents section.
     * You just have to pass the type of Document you need to create
     * @param  item_name options - Folder | Document | Spreadsheet | Presentation |
    */
    async create_new_item_in_files_n_documents(item_name: string | "Folder" | "Document" | "Spreadsheet" | "Presentation") {
        await this.context_click_in_files_n_documents()
        await this.dashboard_iframe.locator(this.selectors.Common.context_option.replace('{}', 'New')).hover()
        await this.dashboard_iframe.locator(this.selectors.Common.sub_context_option.replace('{}', item_name)).click()
        if (item_name == "Folder")
            return await this.create_folder_on_dashboard()
        else if (item_name == 'Note')
            return await this.create_note_on_dashboard()
        else
            return await this.create_doc_on_dashboard(item_name)
    }

    /**
     * This method is used to upload a sample jpg file via filechooser
     * @returns Name of uploaded file (string)
    */
    async upload_file_in_files_n_documents() {
        const filepath = path.resolve(__dirname, '../testdata/File_n_Documents/sample1.jpg')
        const fileChooserPromise = this.page.waitForEvent('filechooser');
        await this.dashboard_iframe.locator(this.selectors.Common.Upload_button).click();
        const fileChooser = await fileChooserPromise;
        await fileChooser.setFiles(filepath);
        await this.page.waitForLoadState('networkidle', { timeout: 1 * 60 * 1000 })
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
            this.masterdata.Files_to_upload.sample1,
            this.masterdata.Files_to_upload.excel
        ]
        const fileChooserPromise = this.page.waitForEvent('filechooser');
        await this.dashboard_iframe.locator(this.selectors.Common.Upload_button).click();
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
        await this.context_click_on_folder('chandrakant')
        await this.dashboard_iframe.locator(this.selectors.Common.context_option.replace('{}', 'New folder')).click()
        let new_folder_name = "Test_folder_" + this.generate_uuid()
        await this.page.keyboard.type(new_folder_name)
        await this.page.keyboard.press('Enter')
        console.log(chalk.green('folder created successfully'))
    }

    /**
     * Copies the specified file to specified folder in Files & Documents module
     * @param item_name name of file that to be copied
     * @param folder_name name of folder in which the file to be pasted
    */
    async copy_to_folder(item_name: string | string[], folder_name: string) {
        if (typeof item_name == "string") {
            await this.perform_right_click_on_element(this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', item_name)), 1000)
        }
        else {
            await this.page.keyboard.down('Control')
            for (let filename of item_name) {
                await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', filename)).click()
            }
            await this.page.keyboard.up('Control')
            await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', item_name[0])).click({ button: 'right' })
        }
        await this.dashboard_iframe.locator(this.selectors.Common.context_option.replace('{}', 'Copy to folder')).click()
        await this.select_folder(folder_name)
        console.log("Item(s) " + item_name + " has been copied to " + folder_name + " successfully")
    }

    async copy_to_folder_by_creating_one(item_name: string | string[]) {
        if (typeof item_name == "string") {
            await this.perform_right_click_on_element(this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', item_name)), 1000)
        }
        else {
            await this.page.keyboard.down('Control')
            for (let filename of item_name) {
                await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', filename)).click()
            }
            await this.page.keyboard.up('Control')
            await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', item_name[0])).click({ button: 'right' })
        }
        await this.dashboard_iframe.locator(this.selectors.Common.context_option.replace('{}', 'Copy to folder')).click()
        let folder_name = await this.add_new_folder_while_selecting_folder()
        await this.select_folder(folder_name)
        console.log("Item(s) " + item_name + " has been copied to " + folder_name + " successfully")
        return folder_name
    }

    async move_to_folder(item_name: string | string[], folder_name: string) {
        if (typeof item_name == "string") {
            await this.perform_right_click_on_element(this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', item_name)), 1000)
            await this.dashboard_iframe.locator(this.selectors.Common.context_option.replace('{}', 'Move to folder')).click()
            await this.select_folder(folder_name)
            console.log("Item " + item_name + " has been moved to " + folder_name + " successfully")
        }
        else {
            await this.page.keyboard.down('Control')
            for (let item of item_name) {
                await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', item)).click()
            }
            await this.page.keyboard.up('Control')
            await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', item_name[0])).click({ button: 'right' })
            await this.dashboard_iframe.locator(this.selectors.Common.context_option.replace('{}', 'Move to folder')).click()
            await this.select_folder(folder_name)
            console.log("Items " + item_name + " has been moved to " + folder_name + " successfully")
        }
    }

    /**
     * Performs a vertical scroll on the content area in files and Documents module
    */
    async perform_scroll_on_content_area() {
        if (await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.content_area).isVisible({ timeout: 500 })) {
            await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.content_area).hover()
            await this.page.mouse.wheel(0, 20)
        }
    }

    /**
     * This method returns a list of names of the items on the present working folder
    */
    async get_all_item_names() {
        return await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.all_items_names).allInnerTexts()
    }

    /**
     * Deletes a specific file from the present working folder
     * @param item_name Name of file to be deleted.
    */
    async delete_item(item_name: string) {
        await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', item_name)).click()
        await this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', item_name)).click({ button: 'right', delay: 1000 })
        await this.dashboard_iframe.locator(this.selectors.Common.context_option.replace('{}', 'Delete')).click({ delay: 1000 })
        await this.dashboard_iframe.locator(this.selectors.Common.confirm_Delete).click({ delay: 1000 })
        await expect(this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', item_name))).not.toBeVisible()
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

    async assert_item_to_be_visible(item_name: string) {
        await expect(this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', item_name))).toBeVisible()
    }

    async assert_item_not_to_be_visible(item_name: string) {
        await expect(this.dashboard_iframe.locator(this.selectors.Files_N_Documents.file_locator.replace('{}', item_name))).not.toBeVisible()
    }

    async add_new_folder_while_selecting_folder() {
        let new_folder_name = "Test_folder_" + this.generate_uuid()
        await this.page.locator(this.selectors.Files_N_Documents.New_Folder_button).click()
        await this.page.locator(this.selectors.Files_N_Documents.private_folder).click()
        await this.page.locator(this.selectors.Files_N_Documents.Name_textbox).fill(new_folder_name)
        await this.page.locator(this.selectors.Files_N_Documents.ok_button_in_create_new_folder).click()
        return new_folder_name
    }

    async create_new_folder_under_folder_on_left_panel(existing_folder_name: string)
    {
        await this.context_click_on_folder(existing_folder_name)
        await this.dashboard_iframe.locator(this.selectors.Common.context_option.replace('{}', 'New folder')).click()
        await this.page.waitForLoadState("networkidle")
        let new_folder_name = "Test_folder_"+ this.generate_uuid()
        await this.page.keyboard.type(new_folder_name)
        await this.page.keyboard.press("Enter")
        return new_folder_name 
    }

    async copy_to_folder_on_left_panel(folder_to_be_copied: string, destination_folder: string) {
        await this.perform_right_click_on_element(this.dashboard_iframe.locator(this.selectors.Files_N_Documents.folder_with_name.replace('{}', folder_to_be_copied)), 1000)
        await this.dashboard_iframe.locator(this.selectors.Common.context_option.replace('{}', 'Copy to folder')).click()
        await this.select_folder(destination_folder)
        console.log("Folder " + folder_to_be_copied + " is successfully copied to folder " + destination_folder)
    }


}