
export interface ITokenGenerator{
    generate(userId: string, username: string | null, role: string): Promise<object>;

    verifyAccessToken(token: string, tokenHash: string): Promise<object>;

    verifyRefreshToken(token: string, tokenHash: string): Promise<object>;
}