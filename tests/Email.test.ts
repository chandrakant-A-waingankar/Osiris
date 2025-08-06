import {test, expect} from '../CustomFixtures/testextended';

test.beforeEach(async({EmailPage})=>{ test.setTimeout(300000); await EmailPage.open_URL_and_perform_login()} )

test.afterEach(async({EmailPage})=> {await EmailPage.logout()})


test('Verify User is able to open EMail module', async({EmailPage})=>{
    await test.step('Open the E-Mail module',                           async() => {await EmailPage.open_module('mail')})
    await test.step('verify the Email window is opened successfully',   async() => {await EmailPage.verify_email_module_opened()})
})

test('Verify user is able to send email to other user', async({EmailPage})=> {
    await test.step('Enter recipient details and send the email',       async() => {await EmailPage.send_email()})
    console.log("Email Sent tested successfully")   
})

test('verify sending multiple emails', async({EmailPage}) => {
    await test.step('Enter recipient details and send the emails',       async() => {await EmailPage.send_emails()})
    console.log("Email Sent tested successfully")
})

test('verify user is able to send email with attachment', async({EmailPage}) => {
    await EmailPage.send_email_with_attachment()
    console.log('Email is sent successfully along with attachment')
})

