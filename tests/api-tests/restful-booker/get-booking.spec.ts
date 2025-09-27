import {test} from '../../../fixtures/hooks-fixture';
import { logger } from '../../../utils/LoggerUtils';

test.describe('GET /booking/:id', () => {

    test('Get all Bookings', async ({ request }) => {
        const bookingIDs = await request.get('/booking');
        console.info(await bookingIDs.json());
    });

        test('Get a Booking from id', async ({ request }) => {
        const bookingIDs = await request.get('/booking/1');
        logger.info(await bookingIDs.json());
    });
});