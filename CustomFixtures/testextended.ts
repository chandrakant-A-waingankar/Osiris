import { test as base, expect } from '@playwright/test';
import {FrameworkBase} from '../Resources/Base'
import { Dashboard } from '../Resources/Dashboard';
import { Email } from '../Resources/Email';
import { Teamchat } from '../Resources/Teamchat';
import { Files_n_Docs } from '../Resources/Files_n_Documents';

type MyFixtures = {
    Base: FrameworkBase;
    DashboardPage: Dashboard;
    EmailPage: Email
    TeamchatPage: Teamchat
    FilesAndDocumentsPage: Files_n_Docs
  };

export const test = base.extend<MyFixtures>({
  Base: async ({ page }, use) => {
    const BaseObject = new FrameworkBase(page)
    await use(BaseObject); // Makes the fixture available to tests
  },
  DashboardPage: async ({page}, use) => {
    const DashboardObject = new Dashboard(page)
    await use(DashboardObject); // Makes the fixture available to tests
  },
  EmailPage: async ({page}, use) => {
    const EmailObject = new Email(page)
    await use(EmailObject); // Makes the fixture available to tests
  },
  TeamchatPage: async ({page}, use) => {
    const TeamchatObject = new Teamchat(page)
    await use(TeamchatObject); // Makes the fixture available to tests
  },
  FilesAndDocumentsPage: async ({page}, use) => {
    const FilesAndDocumentsObject = new Files_n_Docs(page)
    await use(FilesAndDocumentsObject); // Makes the fixture available to tests
  }
});

export { expect } from '@playwright/test';