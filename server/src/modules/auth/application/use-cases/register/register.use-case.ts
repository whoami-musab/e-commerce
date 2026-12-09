import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import type { IPasswordHasher } from "../../ports/password-hasher.port.js";
import type { IUserRepository } from "../../../domain/repositories/user.repository.js";
import { AUTH_TOKENS } from "../../../infrastructure/auth.tokens.js";
import { RegisterCommand } from "./register.command.js";
import { User } from "../../../domain/entities/user.entity.js";

@Injectable()
export class RegisterUseCase {
    constructor(
        @Inject(AUTH_TOKENS.USER_REPOSITORY)
        private readonly userRepo: IUserRepository,

        @Inject(AUTH_TOKENS.PASSWORD_HASHER)
        private readonly passwordHasher: IPasswordHasher,
    ) { }

    async execute(data: RegisterCommand) {
        const user = await this.userRepo.findByEmailOrUsername(data.email)
        if (user) {
            throw new BadRequestException('User already exists!')
        }

        const passwordHash = await this.passwordHasher.hash(data.password)

        const newUser = User.create({
            id: crypto.randomUUID(),
            username: data.username,
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            passwordHash,
        })
        await this.userRepo.create(newUser)

        return {success: true, message: "registration successfull!"}
    }
}