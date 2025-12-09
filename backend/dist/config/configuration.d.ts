declare const _default: () => {
    port: number;
    database: {
        url: string | undefined;
    };
    jwt: {
        secret: string;
        expiresIn: string;
    };
    brevo: {
        apiKey: string | undefined;
        senderName: string;
        senderEmail: string | undefined;
    };
    frontend: {
        url: string;
    };
};
export default _default;
