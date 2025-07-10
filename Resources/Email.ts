import { expect, Page } from "@playwright/test";
import { Dashboard } from "./Dashboard";
import path from "path";
import chalk from "chalk";


export class Email extends Dashboard
{
    //email_module_window = "//div[@id='gui.M#container']"
    email = this.selectors.Email
    maximize_button = 'css= .button.max'
    

    constructor(page: Page) { super(page);  }

    async verify_email_module_opened()
    {
        expect(await this.page.locator(this.selectors.Dashboard.module.replace('{}','mail')).getAttribute('class',{timeout: 1000})).toContain('active')
        console.log(chalk.bgGreen("Email module is opened successfully"))
    }

    async open_folder(folder_name: string)
    {
        await this.page.locator(this.selectors.Email.default_folder_list).getByText(folder_name).click()
        await expect(this.page.locator(this.selectors.Email.subtitle_text)).toHaveText(folder_name)
    }

    async send_email()
    {
        const recepients_data = this.masterdata.Email_Users_data
        for (const [key, value] of Object.entries(recepients_data))
        {
            this.create_new_item('mail')
            await expect(this.page.locator(this.selectors.Email.email_window)).toBeVisible({timeout: 1*60*1000})
            await this.page.locator(this.selectors.Email.main_recepient).fill(value[0])
            await this.page.locator(this.selectors.Email.subject_line).fill(value[1]+this.generate_uuid())
            const mail_body_iframe = this.page.frameLocator(this.selectors.Email.email_body_iframe)
            await mail_body_iframe.locator(this.selectors.Email.email_body).fill(value[2]+this.generate_uuid())
            await this.page.locator(this.selectors.Email.send_button).click()
            await expect(this.page.getByText('Message has been sent')).toBeVisible({timeout: 2*60*1000})
            await this.page.getByText('Message has been sent').waitFor({state: 'hidden', timeout: 1*60*1000})
            console.log(chalk.bgGreen("Mail has been sent to the recepient succesfully"))
            break;
        }
        
    }

    async send_emails()
    {
        const recepients_data = this.masterdata.Email_Users_data
        for (const [key, value] of Object.entries(recepients_data))
        {
            this.create_new_item('mail')
            await expect(this.page.locator(this.selectors.Email.email_window)).toBeVisible({timeout: 1*60*1000})
            await this.page.locator(this.selectors.Email.main_recepient).fill(value[0])
            await this.page.locator(this.selectors.Email.subject_line).fill(value[1]+this.generate_uuid())
            const mail_body_iframe = this.page.frameLocator(this.selectors.Email.email_body_iframe)
            await mail_body_iframe.locator(this.selectors.Email.email_body).fill(value[2]+this.generate_uuid())
            await this.page.locator(this.selectors.Email.send_button).click()
            await expect(this.page.getByText('Message has been sent')).toBeVisible({timeout: 2*60*1000})
            await this.page.getByText('Message has been sent').waitFor({state: 'hidden', timeout: 1*60*1000})
            console.log(chalk.bgGreen("Mail has been sent to the recepient succesfully"))
        }
        
    }

    async send_email_with_attachment()
    {
       const recepients_data = this.masterdata.Email_Users_data
        for (const [key, value] of Object.entries(recepients_data))
        {
            this.create_new_item('mail')
            await expect(this.page.locator(this.selectors.Email.email_window)).toBeVisible({timeout: 1*60*1000})
            await this.page.locator(this.selectors.Email.main_recepient).fill(value[0])
            await this.page.locator(this.selectors.Email.subject_line).fill(value[1]+this.generate_uuid())
            const mail_body_iframe = this.page.frameLocator(this.selectors.Email.email_body_iframe)
            await mail_body_iframe.locator(this.selectors.Email.email_body).fill(value[2]+this.generate_uuid())
            const filepath = path.resolve(__dirname, value[3])
            await this.page.locator(this.selectors.Dashboard.upload_file_in_email).setInputFiles(filepath)
            await this.page.locator(this.selectors.Email.send_button).click()
            await expect(this.page.getByText('Message has been sent')).toBeVisible({timeout: 2*60*1000})
            await this.page.getByText('Message has been sent').waitFor({state: 'hidden', timeout: 1*60*1000})
            console.log(chalk.bgGreen("Mail has been sent to the recepient succesfully"))
            break
        } 
    }

    async close_email_module()
    {
        await expect(this.page.locator(this.selectors.Email.email_module_window)).toBeVisible()
        await this.page.locator(this.selectors.Email.close_email_module_button).click()
        await expect(this.page.locator(this.selectors.Email.email_module_window)).toBeHidden()
        console.log(chalk.bgGreen("Email module window closed successfully"))
    }

}
