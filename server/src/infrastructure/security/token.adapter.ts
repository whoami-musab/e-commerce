import * as argon2 from 'argon2'
import { BadRequestException } from '@nestjs/common';
import { ITokenGenerator } from '../../modules/auth/application/ports/token-generator.port.js';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';


export class TokenRepository implements ITokenGenerator {
    constructor(
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ){}

    async generate(userId: string): Promise<string> {
        const token = await this.jwtService.signAsync(
            {},
            {secret: }
        )
    }
    async verify(token: string, tokenHash: string): Promise<boolean> {
        throw new Error('Method not implemented.');
    }
}