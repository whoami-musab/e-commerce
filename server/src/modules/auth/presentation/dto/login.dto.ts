import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class LoginDto{

    @IsString()
    @IsNotEmpty()
    identifier: string

    @IsNotEmpty()
    @IsString()
    @MinLength(8)
    password: string
}