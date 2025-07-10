import {test, expect} from '../CustomFixtures/testextended'
import { Dashboard } from '../Resources/Dashboard';


test.beforeEach(    async({Base}) =>            { test.setTimeout(300000); await Base.open_URL_and_perform_login()  })

test.afterEach(     async({DashboardPage}) =>   { await DashboardPage.delete_all_items_on_dashboard(); await DashboardPage.logout()    })
                                                  

test('Verify creating folder on Dashboard', async ({DashboardPage}) => {
    await DashboardPage.open_module('dashboard')
    await DashboardPage.create_new_item_from_context_menu('Folder')
})

test('Verify creating Note on Dashboard', async ({DashboardPage}) => {
    await DashboardPage.open_module('dashboard')
    await DashboardPage.create_new_item_from_context_menu('Note')
})

test('Verify creating a Document on Dashboard', {tag: '@doctest'}, async ({DashboardPage}) => {
    await DashboardPage.open_module('dashboard')
    await DashboardPage.create_new_item_from_context_menu('Document')
})

test('Verify creating a Spreadsheet on Dashboard', {tag: '@doctest'}, async ({DashboardPage}) => {
    await DashboardPage.open_module('dashboard')
    await DashboardPage.create_new_item_from_context_menu('Spreadsheet')
})

test('Verify creating a Presentation on Dashboard', {tag: '@doctest'}, async ({DashboardPage}) => {
    await DashboardPage.open_module('dashboard')
    await DashboardPage.create_new_item_from_context_menu('Presentation')
})

test('verify uploading file to dashboard', async ({DashboardPage}) => {
    await DashboardPage.open_module('dashboard')
    await DashboardPage.upload_file_to_dashboard()
})

test('Create Note using New Button', {tag: '@doc1test'}, async ({DashboardPage})=> {
    await DashboardPage.create_new_item('note')
    await DashboardPage.create_note_on_dashboard()
})

test('Create Document using New Button', {tag: '@doc1test'}, async ({DashboardPage})=> {
    await DashboardPage.create_new_item('word')
    await DashboardPage.create_doc_on_dashboard('Document')
})

test('Create Spreadsheet using New Button', {tag: '@doc1test'}, async ({DashboardPage})=> {
    await DashboardPage.create_new_item('excel')
    await DashboardPage.create_doc_on_dashboard('Spreadsheet')
})

test('Create Presentation using New Button', {tag: '@doc1test'}, async ({DashboardPage})=> {
    await DashboardPage.create_new_item('powerpoint')
    await DashboardPage.create_doc_on_dashboard('Presentation')
})