import { APIRequestContext } from '@playwright/test';
import apiPath from '../data/api-data/api-path.json';

export default class CommonApiUtils {

    private request : APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    public async createToken() {
        const authResp = await this.request.post( apiPath['restful-booker'].auth, {
            data:{
                "username": process.env.API_USER_NAME,
                "password": process.env.API_PASSWORD
            }
        })
        const authRespJson = await authResp.json();
        return authRespJson.token;
    }

}
