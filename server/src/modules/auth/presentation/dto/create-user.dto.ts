import { IsEmail, IsNotEmpty, IsString, Min } from "class-validator";

export class CreateUserDto{

    @IsString()
    @IsNotEmpty()
    username: string
    firstName: string
    lastName: string

    @IsNotEmpty()
    @IsEmail()
    email: string

    @IsNotEmpty()
    @IsString()
    @Min(8)
    password: string
}