export declare function getAccessToken(config: {
    email: string;
    name: string;
    rollNo: string;
    accessCode: string;
    clientID: string;
    clientSecret: string;
}): Promise<string>;
