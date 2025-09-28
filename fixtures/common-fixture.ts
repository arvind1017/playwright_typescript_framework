import CommonUtils from "../utils/CommonUtils";
import {test as baseTest} from '../fixtures/page-fixture';
import { logger } from '../utils/LoggerUtils';
import { interceptRest as interceptRestImpl } from "../utils/RestMockUtil";
import type{Operations, RequestsMap} from "../utils/RestMockUtil";
import CommonApiUtils from "../utils/CommonApiUtils";

export type CommonFixturesType = {
    commonUtils: CommonUtils;
    logger: typeof logger;
    interceptRest: (operations: Operations) => Promise<RequestsMap>;
    commonApiUtils: CommonApiUtils;
}

export const test = baseTest.extend<CommonFixturesType>({
    commonUtils: async ({}, use) => {
        await use(new CommonUtils());
    },
    logger: async ({ page }, use) => {
    // Attach browser console logs to Winston
    page.on('console', msg => {
      const logType = msg.type(); // 'log', 'error', 'warning', etc.
      const text = msg.text();

      switch (logType) {
        case 'error':
          logger.error(`[BROWSER] ${text}`);
          break;
        case 'warning':
          logger.warn(`[BROWSER] ${text}`);
          break;
        default:
          logger.info(`[BROWSER] ${text}`);
          break;
      }
    });

    // Attach network errors (optional)
    page.on('requestfailed', request => {
      logger.error(`[REQUEST FAILED] ${request.url()} - ${request.failure()?.errorText}`);
    });

    await use(logger);
    },
    interceptRest: async ({ page }, use) => {
        await use((operations: Operations) => interceptRestImpl(page, operations));
    },
    commonApiUtils: async ({ request }, use) => {
        await use(new CommonApiUtils(request));
    }
});