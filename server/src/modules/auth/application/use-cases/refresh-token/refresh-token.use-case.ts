import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import type { IPasswordHasher } from "../../ports/password-hasher.port.js";
import type { IUserRepository } from "../../../domain/repositories/user.repository.js";
import { AUTH_TOKENS } from "../../../infrastructure/auth.tokens.js";

@Injectable()
export class RefreshTokenUseCase {
    constructor(
        @Inject(AUTH_TOKENS.USER_REPOSITORY)
        private readonly userRepo: IUserRepository,

        @Inject(AUTH_TOKENS.PASSWORD_HASHER)
        private readonly passwordHasher: IPasswordHasher,
    ) { }

    async generate() {
        
    }

    async rotate(){}
}