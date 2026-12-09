import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import type { IUserRepository } from "../../../domain/repositories/user.repository.js";
import type { IPasswordHasher } from "../../ports/password-hasher.port.js";
import { AUTH_TOKENS } from "../../../infrastructure/auth.tokens.js";
import { LoginCommand } from "./login.command.js";

@Injectable()
export class LoginUseCase {
    constructor(
        @Inject(AUTH_TOKENS.USER_REPOSITORY)
        private readonly userRepo: IUserRepository,

        @Inject(AUTH_TOKENS.PASSWORD_HASHER)
        private readonly passwordHasher: IPasswordHasher,
    ) { }

    async execute(data: LoginCommand){
        // Search for given user
        const user = await this.userRepo.findByEmailOrUsername(data.identifier);

        // Not found user
        if(!user){
            throw new BadRequestException('Invalid Credentials!')
        }

        // Hash password
        const passwordHash = await this.passwordHasher.compare(data.password, user.getPasswordHash())
        
        // Hash did'nt match
        if(!passwordHash){
            throw new BadRequestException('Invalid Credentials!')
        }

        // Create session, refreshToken
        
    }
}