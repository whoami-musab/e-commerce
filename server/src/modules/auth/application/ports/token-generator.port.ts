
export interface ITokenGenerator{
    generate(userId: string, username: string, role: string): Promise<object>;

    verify(token: string, tokenHash: string): Promise<object>;
}