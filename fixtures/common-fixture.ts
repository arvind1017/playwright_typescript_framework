import CommonUtils from "../utils/CommonUtils";
import {test as baseTest} from '../fixtures/page-fixture';

export type CommonFixturesType = {
    commonUtils: CommonUtils;
}

export const test = baseTest.extend<CommonFixturesType>({
    commonUtils: async ({}, use) => {
        await use(new CommonUtils());
    }
});