import { Body, Controller, Post } from "@nestjs/common";
import { LoginUseCase } from "../../application/use-cases/login/login.use-case.js";
import { RegisterUseCase } from "../../application/use-cases/register/register.use-case.js";
import { LoginDto } from "../dto/login.dto.js";
import { LoginCommand } from "../../application/use-cases/login/login.command.js";
import { RegisterCommand } from "../../application/use-cases/register/register.command.js";
import { CreateUserDto } from "../dto/create-user.dto.js";

@Controller('auth')
export class AuthController {
    constructor(
        private readonly loginUseCase: LoginUseCase,
        private readonly registerUseCase: RegisterUseCase,
    ){}

    @Post('login')
    login(@Body() dto: LoginDto){
        const command = new LoginCommand(
            dto.identifier,
            dto.password
        )
        return this.loginUseCase.execute(command)
    }

    @Post('register')
    register(@Body() dto: CreateUserDto){
        const command = new RegisterCommand(
            dto.username,
            dto.firstName,
            dto.lastName,
            dto.email,
            dto.password
        )
        return this.registerUseCase.execute(command)
    }
}
