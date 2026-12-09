import { UserRole } from "../enums/user-role.enum.js";


export class User {
    private constructor(
        public readonly id: string,
        public readonly username: string | null,
        public readonly firstName: string,
        public readonly lastName: string,
        public readonly email: string,
        private passwordHash: string,
        public readonly address: string | null,
        private role: UserRole,
        public isVerified: boolean,
        public isActive: boolean,
        public readonly createdAt: Date,
        public updatedAt: Date,
    ) {}

    // Create new User
    static create(params: {
        id: string;
        username?: string | null;
        firstName: string;
        lastName: string;
        email: string;
        passwordHash: string;
        address?: string | null;
    }): User {
        const now = new Date();

        return new User(
            params.id,
            params.username ?? null,
            params.firstName,
            params.lastName,
            params.email,
            params.passwordHash,
            null,
            UserRole.CUSTOMER,
            false,
            true,
            now,
            now,
        );
    }

    // Restore User from Persistence
    static reconstitute(params: {
        id: string;
        username: string | null;
        firstName: string;
        lastName: string;
        email: string;
        passwordHash: string;
        address: string | null;
        role: UserRole;
        isVerified: boolean;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }): User {
        return new User(
            params.id,
            params.username,
            params.firstName,
            params.lastName,
            params.email,
            params.passwordHash,
            params.address,
            params.role,
            params.isVerified,
            params.isActive,
            params.createdAt,
            params.updatedAt,
        );
    }

    getPasswordHash(): string {
        return this.passwordHash;
    }

    getRole(): UserRole {
        return this.role;
    }

    changePassword(newPasswordHash: string): void {
        this.passwordHash = newPasswordHash;
        this.updatedAt = new Date();
    }

    verifyEmail(): void {
        this.isVerified = true;
        this.updatedAt = new Date();
    }

    deactivate(): void {
        this.isActive = false;
        this.updatedAt = new Date();
    }

    activate(): void {
        this.isActive = true;
        this.updatedAt = new Date();
    }
}