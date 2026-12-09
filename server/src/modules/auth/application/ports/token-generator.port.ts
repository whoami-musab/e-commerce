import { GeneratedTokens } from "./generated-token.js";

export interface ITokenGenerator{
    generate(userId: string, username: string | null, role: string): Promise<GeneratedTokens>;

    verifyAccessToken(token: string, tokenHash: string): Promise<string>;

    verifyRefreshToken(token: string, tokenHash: string): Promise<string>;
}