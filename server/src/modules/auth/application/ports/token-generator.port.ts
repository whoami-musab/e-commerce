
export interface ITokenGenerator{
    generate(userId: string, username: string, role: string): Promise<string>;

    verify(token: string, tokenHash: string): Promise<boolean>;
}