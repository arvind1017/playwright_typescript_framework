import cryptojs from 'crypto-js';

export default class CommonUtils {

    private secretKey: string;

    /**
     * Pass the secret key in the evironment variable SECRET_KEY
     * Constructor to initialize the secret key from environment variables.
     * Throws an error if the SECRET_KEY environment variable is not set.
     */
    constructor() {
        // this.secretKey = process.env.SECRET_KEY ? process.env.SECRET_KEY :""; 
        if (process.env.SECRET_KEY){
            this.secretKey = process.env.SECRET_KEY;
        } else {
            throw new Error("Please set the SECRET_KEY environment variable.");
        }
    }

    /**
     * Encrypts the given data using AES encryption.
     * @param data - The data to be encrypted.
     * @returns The encrypted data as a string.
     */
    public encryptData(data: string){
        const encryptedData =  cryptojs.AES.encrypt(data, this.secretKey).toString();
        return encryptedData;
    }

    /**
     * Decrypts the given encrypted data using AES decryption.
     * @param encryptedData - The data to be decrypted.
     * @returns The decrypted data as a string.
     */
    public decryptData(encryptedData: string){
        const bytes = cryptojs.AES.decrypt(encryptedData, this.secretKey);
        const decryptedData = bytes.toString(cryptojs.enc.Utf8);
        return decryptedData;
    }
}