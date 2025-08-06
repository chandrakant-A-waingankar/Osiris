import {test, expect} from '../CustomFixtures/testextended'
import {Base} from '../Resources/Base'
import path = require('path');

test.beforeEach(async({FilesAndDocumentsPage})=>{
    await FilesAndDocumentsPage.open_URL_and_perform_login(); 
    await FilesAndDocumentsPage.open_module('file')
})

test.afterEach(async({FilesAndDocumentsPage})=> {
    await FilesAndDocumentsPage.open_module('file'); await FilesAndDocumentsPage.open_folder('B'); await FilesAndDocumentsPage.delete_all_items()
    await FilesAndDocumentsPage.open_module('file'); await FilesAndDocumentsPage.open_folder('C'); await FilesAndDocumentsPage.delete_all_items()
    await FilesAndDocumentsPage.logout()
})

test('Verify user is able to open specific folder', async({FilesAndDocumentsPage})=>{
    await FilesAndDocumentsPage.open_module('file')
    await FilesAndDocumentsPage.open_folder('B')
})

test('Create new folder', async({FilesAndDocumentsPage}) => {
    await FilesAndDocumentsPage.open_module('file')
    await FilesAndDocumentsPage.create_new_folder_in_files_n_documents()
})

test('Upload a file in newly created folder', async({FilesAndDocumentsPage}) => {
    await FilesAndDocumentsPage.open_module('file')
    await FilesAndDocumentsPage.create_new_folder_in_files_n_documents()
    await FilesAndDocumentsPage.upload_file_in_files_n_documents()
})

test('create new file in Files and Documents', async({FilesAndDocumentsPage}) => {
    await FilesAndDocumentsPage.open_module('file')
    await FilesAndDocumentsPage.open_folder('B')
    await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Document')
})

test.describe('Copy functionality Tests', {tag: '@copy'}, ()=> {

    test('SRNO#66 Copy a single file in same folder', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_module('file')
        await FilesAndDocumentsPage.open_folder('B')
        let file_name = await FilesAndDocumentsPage.upload_file_in_files_n_documents()
        await FilesAndDocumentsPage.copy_to_folder(file_name, 'B')
        await FilesAndDocumentsPage.open_folder('B')
        file_name = FilesAndDocumentsPage.increment_filename_by(file_name,1)
        await FilesAndDocumentsPage.assert_item_to_be_visible(file_name)
    })

    test('SRNO#67 Copy a single document in same folder', async ({ FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let doc_name = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Document')
        await FilesAndDocumentsPage.copy_to_folder(doc_name, 'B')
        doc_name = FilesAndDocumentsPage.increment_filename_by(doc_name,1)
        await FilesAndDocumentsPage.assert_item_to_be_visible(doc_name)
    })

    test('SRNO#68 Copy multuple/bulik files in same folder', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let files = await FilesAndDocumentsPage.upload_mutiple_files_in_files_n_documents()
        await FilesAndDocumentsPage.copy_to_folder(files, 'B')
        for (let file_name of files) {
            file_name = FilesAndDocumentsPage.increment_filename_by(file_name, 1)
            await FilesAndDocumentsPage.assert_item_to_be_visible(file_name)
        }
    })

    test('SRNO#69 Copy multipe/ bulk Documents in same folder', async ({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let doc_names = []
        doc_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Document"))
        doc_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Spreadsheet"))
        doc_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Presentation"))
        await FilesAndDocumentsPage.copy_to_folder(doc_names, 'B')
        for (let doc_name of doc_names){
            await FilesAndDocumentsPage.assert_item_to_be_visible(await FilesAndDocumentsPage.increment_filename_by(doc_name, 1))
        }
    })

    test('SRNO#70 Copy single folder in same folder', async ({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let folder_name = await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder")
        await FilesAndDocumentsPage.copy_to_folder(folder_name, 'B')
        await FilesAndDocumentsPage.assert_item_to_be_visible(FilesAndDocumentsPage.increment_filename_by(folder_name, 1))
    })

    test('SRNO#71 Copy multiple/ bulk folders in same folder', async ({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let folder_names = []
        for (let i=0 ; i<3; i++)
            folder_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder"))
        await FilesAndDocumentsPage.copy_to_folder(folder_names, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        for (let folder_name of folder_names){
            await FilesAndDocumentsPage.assert_item_to_be_visible(folder_name)
        }
    })

    test('SRNO#72 Copy a single file in another folder', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_module('file')
        await FilesAndDocumentsPage.open_folder('B')
        let file_name = await FilesAndDocumentsPage.upload_file_in_files_n_documents()
        await FilesAndDocumentsPage.copy_to_folder(file_name, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        await FilesAndDocumentsPage.assert_item_to_be_visible(file_name)
    })

    test('SRNO#73 copy a single document in another folder', async ({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let doc_name = await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Document")
        await FilesAndDocumentsPage.copy_to_folder(doc_name, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        await FilesAndDocumentsPage.assert_item_to_be_visible(doc_name)
    })

    test('SRNO#74 copy multipe/ bulk files in another folder', async ({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let file_names: string[] = await FilesAndDocumentsPage.upload_mutiple_files_in_files_n_documents()
        await FilesAndDocumentsPage.copy_to_folder(file_names, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        for (let file_name of file_names)
            await FilesAndDocumentsPage.assert_item_to_be_visible(file_name)

    })

    test('SRNO#75 Copy multipe/ bulk Documents in another folder', async ({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let doc_names: string[] = []
        doc_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Document'))
        doc_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Spreadsheet'))
        doc_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Presentation'))
        await FilesAndDocumentsPage.copy_to_folder(doc_names, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        for (let doc_name of doc_names)
            await FilesAndDocumentsPage.assert_item_to_be_visible(doc_name)
    })
    
    test('SRNO#76 copy single folder in another folder', async ({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let folder_name = await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder")
        await FilesAndDocumentsPage.copy_to_folder(folder_name, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        await FilesAndDocumentsPage.assert_item_to_be_visible(folder_name)
    })
    
    test('SRNO#77 copy multiple/ bulk folders in another folder', async ({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let folder_names: string[] = []
        for (let i=0 ; i<3; i++)
            folder_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder"))
        await FilesAndDocumentsPage.copy_to_folder(folder_names, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        for (let folder_name of folder_names)
            await FilesAndDocumentsPage.assert_item_to_be_visible(folder_name)
    })

    test('SRNO#175 copy folder to another existing folder', async ({FilesAndDocumentsPage}) =>{
        await FilesAndDocumentsPage.open_folder('B')
        let folder1 = await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder")
        let folder2 = await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder")
        await FilesAndDocumentsPage.copy_to_folder(folder2, folder1)
        await FilesAndDocumentsPage.open_folder(folder1)
        await FilesAndDocumentsPage.assert_item_to_be_visible(folder2)
    })

    test('SRNO#176 copy folder into new folder by creating it while copying', async ({FilesAndDocumentsPage}) =>{
        await FilesAndDocumentsPage.open_folder('B')
        let item = await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder")
        let new_folder = await FilesAndDocumentsPage.copy_to_folder_by_creating_one(item)
        await FilesAndDocumentsPage.open_module('file')
        await FilesAndDocumentsPage.open_folder(new_folder)
        await FilesAndDocumentsPage.assert_item_to_be_visible(item)
    })

    test('SRNO#177 copy folder to another existing folder (through left panel)', async ({FilesAndDocumentsPage}) =>{
        let folder1 = await FilesAndDocumentsPage.create_new_folder_under_folder_on_left_panel('B')
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.copy_to_folder_on_left_panel(folder1,'C')
        await FilesAndDocumentsPage.open_folder('C')
        await FilesAndDocumentsPage.assert_item_to_be_visible(folder1)
    })

    test('SRNO#178 copy folder into new folder by creating it while copying (through left panel)', async ({FilesAndDocumentsPage}) => {
        let folder1 = await FilesAndDocumentsPage.create_new_folder_under_folder_on_left_panel('B')
        await FilesAndDocumentsPage.open_folder('B')
        let folder2 = await FilesAndDocumentsPage.copy_to_folder_by_creating_one_on_left_panel(folder1)
        await FilesAndDocumentsPage.open_folder(folder2)
        await FilesAndDocumentsPage.assert_item_to_be_visible(folder1)
    })

})

test.describe('Move functionality tests', {tag: '@move'}, ()=> {

    test('SRNO#60 Move a single file to another folder', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let file_name = await FilesAndDocumentsPage.upload_file_in_files_n_documents()
        await FilesAndDocumentsPage.move_to_folder(file_name, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        await FilesAndDocumentsPage.assert_item_to_be_visible(file_name)        
    })

    test('SRNO#61 Move a single document to another folder', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let doc_name = await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Document")
        await FilesAndDocumentsPage.move_to_folder(doc_name, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        await FilesAndDocumentsPage.assert_item_to_be_visible(doc_name) 
    })

    test('SRNO#62 Move multipe/ bulk files to another folder', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let file_names = await FilesAndDocumentsPage.upload_mutiple_files_in_files_n_documents()
        await FilesAndDocumentsPage.move_to_folder(file_names, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        for (let file_name of file_names)
            await FilesAndDocumentsPage.assert_item_to_be_visible(file_name)      
    })

    test('SRNO#63 Move multipe/ bulk Documents to another folder', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let doc_names: string[] = []
        doc_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Document'))
        doc_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Spreadsheet'))
        doc_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Presentation'))
        await FilesAndDocumentsPage.move_to_folder(doc_names, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        for (let doc_name of doc_names)
            await FilesAndDocumentsPage.assert_item_to_be_visible(doc_name)
    })

    test('SRNO#64 move single folder to another folder', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let folder_name = await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder")
        await FilesAndDocumentsPage.move_to_folder(folder_name, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        await FilesAndDocumentsPage.assert_item_to_be_visible(folder_name)
    })

    test('SRNO#65 move multiple/ bulk folders to another folder', async({FilesAndDocumentsPage}) => {
         await FilesAndDocumentsPage.open_folder('B')
        let folder_names: string[] = []
        for (let i=0 ; i<3; i++)
            folder_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder"))
        await FilesAndDocumentsPage.move_to_folder(folder_names, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        for (let folder_name of folder_names)
            await FilesAndDocumentsPage.assert_item_to_be_visible(folder_name)
    })

})

test.describe('Create functionality test', {tag: '@create'}, ()=> {
    test('SRNO#14 create new folder', async({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.create_new_folder_in_files_n_documents()
    })

    test('SRNO#15 create new document', async({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let item = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Document')
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.assert_item_to_be_visible(item)
    })

    test('SRNO#16 create new spreadsheet', async({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let item = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Spreadsheet')
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.assert_item_to_be_visible(item)
    })

    test('SRNO#17 create new ppt', async({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let item = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Presentation')
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.assert_item_to_be_visible(item)
    })

    test('SRNO#25 create mutiple folders with same name', async({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.delete_all_items()
        await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder", "Chandrakant")
        await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder", "Chandrakant")
        await FilesAndDocumentsPage.assert_item_to_be_visible("Chandrakant")
        await FilesAndDocumentsPage.assert_item_to_be_visible(FilesAndDocumentsPage.increment_filename_by("Chandrakant", 1))
    })

    test('SRNO#27 Create new files in folder which is created on Dashboard', async({FilesAndDocumentsPage}) => {        
        console.log("Having issue with the functionality")
    })

    test('SRNO#32 Create nested folders i.e. folders insde folders', async({FilesAndDocumentsPage})=> {
        let folder1 = await FilesAndDocumentsPage.create_new_folder_under_folder_on_left_panel('B')
        await FilesAndDocumentsPage.open_folder('B')
        let folder2 = await FilesAndDocumentsPage.create_new_folder_under_folder_on_left_panel(folder1)
        await FilesAndDocumentsPage.open_folder(folder1)
        let folder3 = await FilesAndDocumentsPage.create_new_folder_under_folder_on_left_panel(folder2)
        await FilesAndDocumentsPage.open_folder(folder2)
        await FilesAndDocumentsPage.assert_folder_to_be_visible(folder1)
        await FilesAndDocumentsPage.assert_folder_to_be_visible(folder2)
        await FilesAndDocumentsPage.assert_folder_to_be_visible(folder3)
    })

    test('SRNO#33 create new folder inside a folder through left panel', async({FilesAndDocumentsPage})=> {
        let folder1 = await FilesAndDocumentsPage.create_new_folder_under_folder_on_left_panel('B')
        await FilesAndDocumentsPage.open_module('file')
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.assert_folder_to_be_visible(folder1)
    })

    test('SRNO#34 create new folder inside a folder through body window', async({FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let item1 = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Folder')
        await FilesAndDocumentsPage.assert_item_to_be_visible(item1)
        await FilesAndDocumentsPage.open_item(item1)
        let item2 = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Folder')
        await FilesAndDocumentsPage.assert_item_to_be_visible(item2)   
    })

    test('SRNO#179 create folder with name containing only alphabets', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Folder', 'AAAaaa')
        await FilesAndDocumentsPage.assert_item_to_be_visible('AAAaaa')
    })

    test('SRNO#180 create folder with name containing only numbers', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Folder', '12345')
        await FilesAndDocumentsPage.assert_item_to_be_visible('12345')
    })

    test('SRNO#181 create folder with name containing only special characters', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Folder', '&##')
        await FilesAndDocumentsPage.assert_item_to_be_visible('&##')
    })

    test('SRNO#182 create folder with alphabets, numbers, special characters, space', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Folder', 'AA aa & ##')
        await FilesAndDocumentsPage.assert_item_to_be_visible('AA aa & ##')
    })

    test('SRNO#183 create file with name containing only alphabets', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.upload_file_in_files_n_documents(Base.masterdata.Files_to_upload.filename_as_AAAaaa)
        await FilesAndDocumentsPage.assert_item_to_be_visible(path.basename(Base.masterdata.Files_to_upload.filename_as_AAAaaa))
    })

    test('SRNO#184 create file with name containing only numbers', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.upload_file_in_files_n_documents(Base.masterdata.Files_to_upload.filename_as_12345)
        await FilesAndDocumentsPage.assert_item_to_be_visible(path.basename(Base.masterdata.Files_to_upload.filename_as_12345))
    })

    test('SRNO#185 create file with name containing only special characters', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.upload_file_in_files_n_documents(Base.masterdata.Files_to_upload['filename_as_&#'])
        await FilesAndDocumentsPage.assert_item_to_be_visible(path.basename(Base.masterdata.Files_to_upload['filename_as_&#']))
    })

    test('SRNO#186 create file with alphabets, numbers, special characters, space', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.upload_file_in_files_n_documents(Base.masterdata.Files_to_upload['filename_as_AA aa 12345 ##'])
        await FilesAndDocumentsPage.assert_item_to_be_visible(path.basename(Base.masterdata.Files_to_upload['filename_as_AA aa 12345 ##']))
    })

    test('SRNO#187 create Documents with name containing only alphabets', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let doc_name = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Document', 'AAAaaa')
        await FilesAndDocumentsPage.assert_item_to_be_visible(doc_name)
    })

    test('SRNO#188 create Documents with name containing only numbers', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let doc_name = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Spreadsheet', '12345')
        await FilesAndDocumentsPage.assert_item_to_be_visible(doc_name)
    })

    test('SRNO#189 create Documents with name containing only special characters', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let doc_name = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Presentation', '&##')
        await FilesAndDocumentsPage.assert_item_to_be_visible(doc_name)
    })

    test('SRNO#190 create Documents with alphabets, numbers, special characters, space', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let doc_name = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Presentation', 'AA aa & ##')
        await FilesAndDocumentsPage.assert_item_to_be_visible(doc_name)
    })

})

test('Delete folders', async ({FilesAndDocumentsPage}) =>{
    await FilesAndDocumentsPage.open_folder('Documents')
    for (let i=1; i<=5; i++)
        await FilesAndDocumentsPage.create_new_folder_in_files_n_documents()
    await FilesAndDocumentsPage.delete_all_folders_on_left_panel()
})

test.describe('Delete functionality tests', {tag: '@delete'}, () => {
    
    test('SRNO#18 verify ctrl+A and delete', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let items = []
        items.push( await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Folder') )
        items.push( await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Document') )
        items.push( await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Spreadsheet') )
        await FilesAndDocumentsPage.item(items[0]).click()
        await FilesAndDocumentsPage.page.keyboard.press('Control+a')
        await FilesAndDocumentsPage.page.keyboard.press('Delete')
        await FilesAndDocumentsPage.confirm_Delete().click({delay: 1000})
        for (let item of items)
            await FilesAndDocumentsPage.assert_item_not_to_be_visible(item)
    } )

    test('SRNO#19 verify keyboard delete on files', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let file = await FilesAndDocumentsPage.upload_file_in_files_n_documents()
        await FilesAndDocumentsPage.item(file).click()
        await FilesAndDocumentsPage.page.keyboard.press('Delete', {delay: 1000})
        await FilesAndDocumentsPage.confirm_Delete().click()
        await FilesAndDocumentsPage.assert_item_not_to_be_visible(file)
    } )

    test('SRNO#20 verify keyboard delete on folders', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let folder = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Folder')
        await FilesAndDocumentsPage.item(folder).click()
        await FilesAndDocumentsPage.page.keyboard.press('Delete', {delay: 1000})
        await FilesAndDocumentsPage.confirm_Delete().click()
        await FilesAndDocumentsPage.assert_item_not_to_be_visible(folder)
    } )

    test('SRNO#39 verify delete option is not shown for default folders', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.folder_with_name('Dashboard').first().click({button: 'right'})
        await expect(FilesAndDocumentsPage.context_option('Delete')).not.toBeVisible({timeout: 5000})
        await FilesAndDocumentsPage.folder_with_name('Dashboard').nth(1).click({button: 'right'})
        await expect(FilesAndDocumentsPage.context_option('Delete')).not.toBeVisible({timeout: 5000})
    } )

    test('SRNO#40 verify delete option shows for folders other than default', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.context_click_on_folder('B')
        await expect(FilesAndDocumentsPage.context_option('Delete')).toBeVisible()
    } )

    test('SRNO#41 verify deleted folder is present in Trash', async ({FilesAndDocumentsPage}) => {
        console.log("It is design constraint: Folders could not be shown in Trash")
    } )

    test('SRNO#42 verify files and documents are presnet in Trash if whole folder is deleted', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let folder = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Folder')
        await FilesAndDocumentsPage.open_item(folder)
        let items: string[] = []
        items.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Document'))
        items.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Spreadsheet'))
        items.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Presentation'))
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.delete_item(folder)
        await FilesAndDocumentsPage.open_folder('Trash')
        for (let item of items)
            await FilesAndDocumentsPage.assert_item_to_be_visible(item)
    } )

    test('SRNO#43 verify files are present (in Trash) if deleted singly', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let item = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Spreadsheet')
        await FilesAndDocumentsPage.delete_item(item)
        await FilesAndDocumentsPage.open_folder('Trash')
        await FilesAndDocumentsPage.assert_item_to_be_visible(item)
    } )

    test('SRNO#44 verify restoring a file', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let document = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Spreadsheet')
        await FilesAndDocumentsPage.delete_item(document)
        await FilesAndDocumentsPage.open_folder('Trash')
        await FilesAndDocumentsPage.item(document).click({button: 'right'})
        await FilesAndDocumentsPage.context_option('Restore').click()
        await FilesAndDocumentsPage.select_folder_in_popup('B')
        await FilesAndDocumentsPage.assert_item_not_to_be_visible(document)
        await FilesAndDocumentsPage.open_folder('B')
        await FilesAndDocumentsPage.assert_item_to_be_visible(document)
    } )

    test('SRNO#45 select multiple files using CTRL and delete', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let items = await FilesAndDocumentsPage.upload_mutiple_files_in_files_n_documents()
        await FilesAndDocumentsPage.select_items(items)
        await FilesAndDocumentsPage.item(items[0]).click({button: 'right'})
        await FilesAndDocumentsPage.context_option('Delete').click({delay: 1000})
        await FilesAndDocumentsPage.confirm_Delete().click({delay: 1000})
        for (let item of items)
            await FilesAndDocumentsPage.assert_item_not_to_be_visible(item)
    } )

    test('SRNO#46 select multiple folders using CTRL and delete on left panel', async ({FilesAndDocumentsPage}) => {
        let folders = []
        for (let i = 1; i <= 3; i++) // creating 3 new folders on left panel
            folders.push(await FilesAndDocumentsPage.create_new_folder_in_files_n_documents())
        await FilesAndDocumentsPage.select_folders_on_left_panel(folders) // selecting folders on left panel using CTRL and click
        await FilesAndDocumentsPage.folder_with_name(folders[0]).click({button: 'right', delay: 1000})
        await FilesAndDocumentsPage.context_option('Delete').click({delay: 1000})

        await FilesAndDocumentsPage.confirm_Delete().click({delay: 1000})
        for (let folder of folders)
            await FilesAndDocumentsPage.assert_folder_not_to_be_visible(folder)
    } )

    test('SRNO#159 Files in Trash shows the original location from where it was deleted', async ({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let item = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Document')
        await FilesAndDocumentsPage.delete_item(item)
        await FilesAndDocumentsPage.open_folder('Trash')
        await expect(FilesAndDocumentsPage.item(item).locator('span').nth(2)).toHaveText('B')
    } )
})

test.describe('Pin/Unpin functionality tests', {tag: '@pin'}, () => {
    
    test('SRNO#84 pin the folder on dashboard (verify using both right click option and grid layout icon)', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let item = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Folder')
        await FilesAndDocumentsPage.item(item).click({button: 'right'})
        await FilesAndDocumentsPage.context_option('Pin to Dashboard').click()
        await FilesAndDocumentsPage.item(item).click({button: 'right'})
        await expect(FilesAndDocumentsPage.context_option('Pin to Dashboard')).not.toBeVisible()
        await FilesAndDocumentsPage.open_module('dashboard')
        await expect( FilesAndDocumentsPage.dashboard_item(item) ).toBeVisible()
    })

    test('SRNO#85 pin any file on dashboard (verify using both right click option and grid layout icon)', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let item = await FilesAndDocumentsPage.upload_file_in_files_n_documents()
        await FilesAndDocumentsPage.item(item).click({button: 'right'})
        await FilesAndDocumentsPage.context_option('Pin to Dashboard').click()
        await FilesAndDocumentsPage.item(item).click({button: 'right'})
        await expect(FilesAndDocumentsPage.context_option('Pin to Dashboard')).not.toBeVisible()
        await FilesAndDocumentsPage.open_module('dashboard')
        await expect( FilesAndDocumentsPage.dashboard_item(item) ).toBeVisible()
    })

    test('SRNO#86 pin any document on dashboard (verify using both right click option and grid layout icon)', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let item = await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Spreadsheet')
        await FilesAndDocumentsPage.item(item).click({button: 'right'})
        await FilesAndDocumentsPage.context_option('Pin to Dashboard').click()
        await FilesAndDocumentsPage.item(item).click({button: 'right'})
        await expect(FilesAndDocumentsPage.context_option('Pin to Dashboard')).not.toBeVisible()
        await FilesAndDocumentsPage.open_module('dashboard')
        await expect( FilesAndDocumentsPage.dashboard_item(item) ).toBeVisible()
    })

    test('SRNO#87 unpin the pinned Document, File and Folder from the module (verify using both right click option and grid layout icon)', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let items = []
        items.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Spreadsheet'))
        items.push(await FilesAndDocumentsPage.upload_file_in_files_n_documents())
        items.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Folder'))
        for (let item of items) {
            await FilesAndDocumentsPage.item(item).click({button: 'right'})
            await FilesAndDocumentsPage.context_option('Pin to Dashboard').click()
            await FilesAndDocumentsPage.item(item).click({button: 'right'})
            await expect(FilesAndDocumentsPage.context_option('Pin to Dashboard')).not.toBeVisible()
            await FilesAndDocumentsPage.open_module('dashboard')
            await expect( FilesAndDocumentsPage.dashboard_item(item) ).toBeVisible()
            await FilesAndDocumentsPage.open_module('file')
            await FilesAndDocumentsPage.open_folder('B')
            await FilesAndDocumentsPage.item(item).click({button: 'right'})
            await FilesAndDocumentsPage.context_option('Unpin from Dashboard').click()
            await FilesAndDocumentsPage.item(item).click({button: 'right'})
            await expect(FilesAndDocumentsPage.context_option('Unpin from Dashboard')).not.toBeVisible()
            await FilesAndDocumentsPage.open_module('dashboard')
            await expect( FilesAndDocumentsPage.dashboard_item(item) ).not.toBeVisible()
            await FilesAndDocumentsPage.open_module('file')
            await FilesAndDocumentsPage.open_folder('B')
        }

    })

    test('SRNO#88 pin the file, document and folder and unpin them from Dashboard', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let items = []
        items.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Spreadsheet'))
        items.push(await FilesAndDocumentsPage.upload_file_in_files_n_documents())
        items.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Folder'))
        for (let item of items) {
            await FilesAndDocumentsPage.item(item).click({button: 'right'})
            await FilesAndDocumentsPage.context_option('Pin to Dashboard').click()
            await FilesAndDocumentsPage.item(item).click({button: 'right'})
            await expect(FilesAndDocumentsPage.context_option('Pin to Dashboard')).not.toBeVisible()
        }
        await FilesAndDocumentsPage.open_module('dashboard')
        for (let item of items) {
            await FilesAndDocumentsPage.dashboard_item(item).click({button: 'right'})
            await FilesAndDocumentsPage.context_option('Unpin from Dashboard').click()
            await expect( FilesAndDocumentsPage.dashboard_item(item) ).not.toBeVisible()
        }
        await FilesAndDocumentsPage.open_module('file')
        await FilesAndDocumentsPage.open_folder('B')
        for (let item of items) {
            await FilesAndDocumentsPage.assert_item_to_be_visible(item)
        } 
    })

    test('SRNO#89 pin and unpin the folder through left panel', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_folder('B')
        let folder = await FilesAndDocumentsPage.create_new_folder_in_files_n_documents()
        await FilesAndDocumentsPage.folder_with_name(folder).click({button: "right"})
        await FilesAndDocumentsPage.context_option('Pin to Dashboard').click()
        await FilesAndDocumentsPage.folder_with_name(folder).click({button: "right"})
        await expect(FilesAndDocumentsPage.context_option('Pin to Dashboard')).not.toBeVisible()
        await FilesAndDocumentsPage.open_module('dashboard')
        await expect(FilesAndDocumentsPage.dashboard_item(folder)).toBeVisible()
        await FilesAndDocumentsPage.open_module('file')
        await FilesAndDocumentsPage.folder_with_name(folder).click({button: 'right'})
        await FilesAndDocumentsPage.context_option('Unpin from Dashboard').click()
        await FilesAndDocumentsPage.folder_with_name(folder).click({button: 'right'})
        await expect(FilesAndDocumentsPage.context_option('Unpin from Dashboard')).not.toBeVisible()
    })

    test('SRNO#90 Folder, File and Documents which are created On Dashboard should not have pin / unpin context menu option', async({FilesAndDocumentsPage}) => {
        await FilesAndDocumentsPage.open_module('dashboard')
        let items_on_dashboard = []
        items_on_dashboard.push( await FilesAndDocumentsPage.create_new_item_from_context_menu('Folder') )
        items_on_dashboard.push( await FilesAndDocumentsPage.upload_file_to_dashboard() )
        items_on_dashboard.push( await FilesAndDocumentsPage.create_new_item_from_context_menu('Spreadsheet') )
        for (let item of items_on_dashboard) {
            await FilesAndDocumentsPage.dashboard_item(item).click({button: 'right'});
            await expect(FilesAndDocumentsPage.context_option('Pin to Dashboard')).not.toBeVisible();
            await expect(FilesAndDocumentsPage.context_option('Unpin from Dashboard')).not.toBeVisible();
        }
    })
})
