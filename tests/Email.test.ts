import {test, expect} from '../CustomFixtures/testextended';
import { Dashboard } from '../Resources/Dashboard';



test.beforeEach(async({Base})=>{ test.setTimeout(300000); await Base.open_URL_and_perform_login()} )

test.afterEach(async({DashboardPage})=> {await DashboardPage.logout()})

test('Verify User is able to open EMail module', async({page,DashboardPage,EmailPage})=>{
    await test.step('Open the E-Mail module',                           async() => {await DashboardPage.open_module('mail')})
    await test.step('verify the Email window is opened successfully',   async() => {await EmailPage.verify_email_module_opened()})
})

test('Verify user is able to send email to other user', async({DashboardPage, EmailPage})=>{
    await test.step('Enter recipient details and send the email',       async() => {await EmailPage.send_email()})
    console.log("Email Sent tested successfully")   
})

test('verify sending multiple emails', async({DashboardPage, EmailPage}) => {
    await test.step('Enter recipient details and send the emails',       async() => {await EmailPage.send_emails()})
    console.log("Email Sent tested successfully")
})

test('verify user is able to send email with attachment', async({DashboardPage, EmailPage}) => {
    await EmailPage.send_email_with_attachment()
    console.log('Email is sent successfully along with attachment')
})

