export interface IRefreshTokenRepository {
    save(data: {
        userId: string,
        tokenHash: string,
        expiresAt: Date,
    }): Promise<void>;

    generate(): Promise<string>;

    rotate(token: string): Promise<string>;

    findByHash(token: string): Promise<string | null>;

    revoke(token: string): Promise<void>;

    revokeAllByUserId(userId: string): Promise<void>;
}