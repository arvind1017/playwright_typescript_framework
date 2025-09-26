import {test as baseTest} from './common-fixture';
import type { PageFixtureType } from './page-fixture';


type HooksFixtureType= {
    gotoUrl: any;
    logout: any;
}

export const test = baseTest.extend<HooksFixtureType>({
    gotoUrl: async ({loginPage}: PageFixtureType, use : any) => {
        await loginPage.gotoOrangeHrm();
        await use();
    },
    logout: async ({homePage}: PageFixtureType, use : any) => {
        await use();
        await homePage.logOut();
    }
});