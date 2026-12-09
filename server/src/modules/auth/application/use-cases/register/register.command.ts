export class RegisterCommand{
    constructor(
        public readonly username: string,
        public readonly firstName: string,
        public readonly lastName: string,
        public readonly email: string,
        public readonly password: string,
    ){}
}