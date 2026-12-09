import { IsEmail, IsNotEmpty, IsString, Min } from "class-validator";

export class LoginDto{

    @IsString()
    @IsNotEmpty()
    identifier: string

    @IsNotEmpty()
    @IsString()
    @Min(8)
    password: string
}