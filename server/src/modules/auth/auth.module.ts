import { Module } from "@nestjs/common";
import { PrismaService } from "../../infrastructure/databases/postgres/prisma/prisma.service.js";
import { PrismaUserRepo } from "./infrastructure/persistence/repositories/prisma-user.repository.js";
import { RegisterUseCase } from "./application/use-cases/register/register.use-case.js";
import { LoginUseCase } from "./application/use-cases/login/login.use-case.js";
import { AUTH_TOKENS } from "./infrastructure/auth.tokens.js";
import { ArgonHasher } from "./infrastructure/security/argon-hasher.adapter.js";
import { AuthController } from "./presentation/controllers/auth.controller.js";
import { JwtTokenAdapter } from "./infrastructure/security/jwt-token.adapter.js";
import { JwtService } from "@nestjs/jwt";

@Module({
    providers: [
        PrismaService,
        JwtService,
        {
            provide: AUTH_TOKENS.USER_REPOSITORY,
            useClass: PrismaUserRepo,
        },
        {
            provide: AUTH_TOKENS.PASSWORD_HASHER,
            useClass: ArgonHasher,
        },
        {
            provide: AUTH_TOKENS.TOKEN_REPOSITORY,
            useClass: JwtTokenAdapter,
        },
        RegisterUseCase,
        LoginUseCase
    ],
    exports: [RegisterUseCase, LoginUseCase],
    controllers: [AuthController]
})
export class AuthModule {

}