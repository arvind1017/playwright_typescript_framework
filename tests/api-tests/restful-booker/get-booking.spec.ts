import {test} from '../../../fixtures/hooks-fixture';
import { logger } from '../../../utils/LoggerUtils';
import { expect } from '@playwright/test';
import apiPath from '../../../data/api-data/api-path.json';
import bookingIdData from '../../../data/api-data/restful-broker/bookings/booking-id-data.json';
import CommonApiUtils from '../../../utils/CommonApiUtils';

test.describe('GET /booking/:id', () => {

    test('Get all Bookings', async ({ request }) => {
        const bookingIDs = await request.get(apiPath['restful-booker'].booking);
        //console.info(await bookingIDs.json());
        expect(bookingIDs.status()).toBe(200);
        expect(bookingIDs.statusText()).toBe('OK');
        if (Array.isArray(bookingIDs)) {
            expect(Object.keys(bookingIDs[0])).toEqual(
                expect.arrayContaining(['bookingid']));
            } 
        });

    test('Get a Booking from id', async ({ request }) => {
        const bookingInfo = await request.get(`${apiPath['restful-booker'].booking}/${bookingIdData.id}`);
        console.log(bookingInfo);
        const bookingData = await bookingInfo.json();
        console.info(bookingData);
        expect(bookingInfo.status()).toBe(200);
        expect(bookingInfo.statusText()).toBe('OK');
        expect(bookingData).not.toBeNull();
        expect(Object.keys(bookingData)).toEqual(
            expect.arrayContaining(['firstname', 'lastname', 'totalprice', 'depositpaid', 'bookingdates']));
    });

    test("Update a booking with Auth token passed in header", {
        tag:['@sanity', '@auth_token']
        }, async({request, commonApiUtils}) => {
            const token = await commonApiUtils.createToken();
            const bookingUpdate = await request.put(`${apiPath['restful-booker'].booking}/${bookingIdData.id}`, {
                data: {
                    "firstname": "UpdatedFirstName",
                    "lastname": "UpdatedLastName",
                    "totalprice": 150,
                    "depositpaid": true,
                    "bookingdates": {
                        "checkin": "2023-01-01",
                        "checkout": "2023-01-10"
                    }
                },
                headers: {
                    "Cookie": `token=${token}`
                }
            });
            expect(bookingUpdate.status()).toBe(200);
            expect(bookingUpdate.statusText()).toBe('OK');
        });
});