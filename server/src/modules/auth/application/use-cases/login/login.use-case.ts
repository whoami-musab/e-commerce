import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import type { IUserRepository } from "../../../domain/repositories/user.repository.js";
import type { IPasswordHasher } from "../../ports/password-hasher.port.js";
import { AUTH_TOKENS } from "../../../infrastructure/auth.tokens.js";
import { LoginCommand } from "./login.command.js";
import type { ITokenGenerator } from "../../ports/token-generator.port.js";

@Injectable()
export class LoginUseCase {
    constructor(
        @Inject(AUTH_TOKENS.USER_REPOSITORY)
        private readonly userRepo: IUserRepository,

        @Inject(AUTH_TOKENS.PASSWORD_HASHER)
        private readonly passwordHasher: IPasswordHasher,

        @Inject(AUTH_TOKENS.TOKEN_REPOSITORY)
        private readonly tokenRepo: ITokenGenerator
    ) { }

    async execute(data: LoginCommand){
        // Search for given user
        const user = await this.userRepo.findByEmailOrUsername(data.identifier);

        // Not found user
        if(!user){
            throw new BadRequestException('Invalid Credentials!')
        }

        // Hash password
        const passwordHash = await this.passwordHasher.compare(user.getPasswordHash(), data.password)
        
        // Hash did'nt match
        if(!passwordHash){
            throw new BadRequestException('Invalid Credentials!')
        }

        // Create session, refreshToken
        const token = await this.tokenRepo.generate(user.id, null, user.getRole())

        return {
            success: true,
            token
        }
    }
}