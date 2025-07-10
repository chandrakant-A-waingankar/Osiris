import {test, expect} from '../CustomFixtures/testextended'

test.beforeEach(async({Base, FilesAndDocumentsPage})=>{
    await Base.open_URL_and_perform_login(); 
    await FilesAndDocumentsPage.open_module('file')
})

test.afterEach(async({DashboardPage, FilesAndDocumentsPage})=> {
    await FilesAndDocumentsPage.open_folder('B'); await FilesAndDocumentsPage.delete_all_items()
    await FilesAndDocumentsPage.open_folder('C'); await FilesAndDocumentsPage.delete_all_items()
    await DashboardPage.logout()
})

test('Verify user is able to open specific folder', async({DashboardPage, FilesAndDocumentsPage})=>{
    await DashboardPage.open_module('file')
    await FilesAndDocumentsPage.open_folder('B')
})

test('Create new folder', async({DashboardPage, FilesAndDocumentsPage}) => {
    await DashboardPage.open_module('file')
    await FilesAndDocumentsPage.create_new_folder_in_files_n_documents()
})

test('Upload a file in newly created folder', async({DashboardPage, FilesAndDocumentsPage}) => {
    await DashboardPage.open_module('file')
    await FilesAndDocumentsPage.create_new_folder_in_files_n_documents()
    await FilesAndDocumentsPage.upload_file_in_files_n_documents()
})

test('create new file in Files and Documents', async({DashboardPage, FilesAndDocumentsPage}) => {
    await DashboardPage.open_module('file')
    await FilesAndDocumentsPage.open_folder('B')
    await FilesAndDocumentsPage.create_new_item_in_files_n_documents('Document')
})

test.describe('Copy functionality Tests', {tag: '@copy'}, ()=> {

    test('SRNO#66 Copy a single file in same folder', async({DashboardPage, FilesAndDocumentsPage}) => {
        await DashboardPage.open_module('file')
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

    test('SRNO#72 Copy a single file in another folder', async({DashboardPage, FilesAndDocumentsPage}) => {
        await DashboardPage.open_module('file')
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

    test('SRNO#75 Copy multipe/ bulk Documents in another folder', async ({DashboardPage, FilesAndDocumentsPage})=> {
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
    
    test('SRNO#76 copy single folder in another folder', async ({DashboardPage, FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let folder_name = await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder")
        await FilesAndDocumentsPage.copy_to_folder(folder_name, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        await FilesAndDocumentsPage.assert_item_to_be_visible(folder_name)
    })
    
    test('SRNO#77 copy multiple/ bulk folders in another folder', async ({DashboardPage, FilesAndDocumentsPage})=> {
        await FilesAndDocumentsPage.open_folder('B')
        let folder_names: string[] = []
        for (let i=0 ; i<3; i++)
            folder_names.push(await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder"))
        await FilesAndDocumentsPage.copy_to_folder(folder_names, 'C')
        await FilesAndDocumentsPage.open_folder('C')
        for (let folder_name of folder_names)
            await FilesAndDocumentsPage.assert_item_to_be_visible(folder_name)
    })

    test('SRNO#175 copy folder to another existing folder', async ({DashboardPage, FilesAndDocumentsPage}) =>{
        await FilesAndDocumentsPage.open_folder('B')
        let folder1 = await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder")
        let folder2 = await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder")
        await FilesAndDocumentsPage.copy_to_folder(folder2, folder1)
        await FilesAndDocumentsPage.open_folder(folder1)
        await FilesAndDocumentsPage.assert_item_to_be_visible(folder2)
    })

    test('SRNO#176 copy folder into new folder by creating it while copying', async ({DashboardPage, FilesAndDocumentsPage}) =>{
        await FilesAndDocumentsPage.open_folder('B')
        let item = await FilesAndDocumentsPage.create_new_item_in_files_n_documents("Folder")
        let new_folder = await FilesAndDocumentsPage.copy_to_folder_by_creating_one(item)
        await FilesAndDocumentsPage.open_module('file')
        await FilesAndDocumentsPage.open_folder(new_folder)
        await FilesAndDocumentsPage.assert_item_to_be_visible(item)
    })

    test.only('SRNO#177 copy folder to another existing folder (through left panel)', async ({DashboardPage, FilesAndDocumentsPage}) =>{
        let folder1 = await FilesAndDocumentsPage.create_new_folder_under_folder_on_left_panel('B')
        await FilesAndDocumentsPage.open_module('file')
        await FilesAndDocumentsPage.copy_to_folder_on_left_panel(folder1,'C')
        await FilesAndDocumentsPage.open_folder('C')
        await FilesAndDocumentsPage.assert_item_to_be_visible(folder1)
    })

    test('SRNO#178 copy folder into new folder by creating it while copying (through left panel)', async ({DashboardPage, FilesAndDocumentsPage}) =>{
       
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