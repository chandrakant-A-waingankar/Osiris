import { expect, Page, Locator, FrameLocator } from "@playwright/test";
import { Dashboard } from "./Dashboard";
import { Base } from './Base'
import path from "path";
import chalk from "chalk";


export class Email extends Dashboard
{
    default_folder_list =       (): Locator =>          this.page.locator("div[id='gui.M.bar.slide.1#system']")
    subtitle_text =             (): Locator =>          this.page.locator("span[id='gui.M#subtitle_text']")
    email_window =              (): Locator =>          this.page.locator("div[id='gui.frm_compose#container']")
    main_recepient =            (): Locator =>          this.page.locator("input[id='gui.frm_compose.to.plus#main']")
    subject_line =              (): Locator =>          this.page.locator("input[id='gui.frm_compose.subject#main']")
    mail_body_iframe =          (): FrameLocator =>     this.page.frameLocator("//iframe[@class='fr-iframe']")
    email_body =                (): Locator =>          this.mail_body_iframe().locator("body.fr-element.fr-view")
    send_button =               (): Locator =>          this.page.locator("input[id='gui.frm_compose.x_btn_send#main']")
    upload_file_in_email =      (): Locator =>          this.page.locator("#gui\\.frm_compose+input[type=file]")
    email_module_window =       (): Locator =>          this.page.locator("//div[@id='gui.M#container']")
    close_email_module_button = (): Locator =>          this.page.locator("div[id='gui.M#rem']")

    constructor(page: Page) { super(page);  }

    async verify_email_module_opened()
    {
        expect(await this.module('mail').getAttribute('class',{timeout: 1000})).toContain('active')
        console.log(chalk.green("Email module is opened successfully"))
    }

    async open_folder(folder_name: string)
    {
        await this.default_folder_list().getByText(folder_name).click()
        await expect(this.subtitle_text()).toHaveText(folder_name)
    }

    async send_email()
    {
        const recepients_data = Base.masterdata.Email_Users_data
        for (const [key, value] of Object.entries(recepients_data))
        {
            this.create_new_item('mail')
            await expect(this.email_window()).toBeVisible({timeout: 1*60*1000})
            await this.main_recepient().fill(value[0])
            await this.subject_line().fill(value[1]+this.generate_uuid())
            //const mail_body_iframe = this.page.frameLocator(Base.selectors.Email.email_body_iframe)
            //await mail_body_iframe.locator(Base.selectors.Email.email_body)
            await this.email_body().fill(value[2]+this.generate_uuid())
            await this.send_button().click()
            await expect(this.page.getByText('Message has been sent')).toBeVisible({timeout: 2*60*1000})
            await this.page.getByText('Message has been sent').waitFor({state: 'hidden', timeout: 1*60*1000})
            console.log(chalk.green("Mail has been sent to the recepient succesfully"))
            break;
        }
        
    }

    async send_emails()
    {
        const recepients_data = Base.masterdata.Email_Users_data
        for (const [key, value] of Object.entries(recepients_data))
        {
            this.create_new_item('mail')
            await expect(this.email_window()).toBeVisible({timeout: 1*60*1000})
            await this.main_recepient().fill(value[0])
            await this.subject_line().fill(value[1]+this.generate_uuid())
            //const mail_body_iframe = this.page.frameLocator(Base.selectors.Email.email_body_iframe)
            //await mail_body_iframe.locator(Base.selectors.Email.email_body).fill(value[2]+this.generate_uuid())
            await this.email_body().fill(value[2]+this.generate_uuid())
            await this.send_button().click()
            await expect(this.page.getByText('Message has been sent')).toBeVisible({timeout: 2*60*1000})
            await this.page.getByText('Message has been sent').waitFor({state: 'hidden', timeout: 1*60*1000})
            console.log(chalk.green("Mail has been sent to the recepient succesfully"))
        }
        
    }

    async send_email_with_attachment()
    {
       const recepients_data = Base.masterdata.Email_Users_data
        for (const [key, value] of Object.entries(recepients_data))
        {
            this.create_new_item('mail')
            await expect(this.email_window()).toBeVisible({timeout: 1*60*1000})
            await this.main_recepient().fill(value[0])
            await this.subject_line().fill(value[1] + this.generate_uuid())
            //const mail_body_iframe = this.page.frameLocator(Base.selectors.Email.email_body_iframe)
            //await mail_body_iframe.locator(Base.selectors.Email.email_body).fill(value[2]+this.generate_uuid())
            await this.email_body().fill(value[2]+this.generate_uuid())
            const filepath = path.resolve(__dirname, value[3])
            await this.upload_file_in_email().setInputFiles(filepath)
            await this.send_button().click()
            await expect(this.page.getByText('Message has been sent')).toBeVisible({timeout: 2*60*1000})
            await this.page.getByText('Message has been sent').waitFor({state: 'hidden', timeout: 1*60*1000})
            console.log(chalk.green("Mail has been sent to the recepient succesfully"))
            break
        } 
    }

    async close_email_module() {
        await expect(this.email_module_window()).toBeVisible()
        await this.close_email_module_button().click()
        await expect(this.email_module_window()).toBeHidden()
        console.log(chalk.green("Email module window closed successfully"))
    }

}
