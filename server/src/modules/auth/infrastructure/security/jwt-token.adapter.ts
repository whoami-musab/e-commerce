import { BadRequestException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { ArgonHasher } from './argon-hasher.adapter.js';
import { ITokenGenerator } from '../../application/ports/token-generator.port.js';


export class TokenRepository implements ITokenGenerator {
    constructor(
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
        private readonly argonHasher: ArgonHasher
    ){}

    async generate(userId: string, username: string, role: string): Promise<object> {
        // Check empty fields
        if(!userId || !username || !role){
            throw new UnauthorizedException('Credentials required!')
        }

        // Assign access token
        const accessToken = await this.jwtService.signAsync(
            {userId, username, role},
            {
                secret: this.configService.getOrThrow<string>('ACCESS_SECRET'),
                expiresIn: '15m',
            }
        )
        
        // Hash token
        
        // Assign refresh token
        const refreshToken = await this.jwtService.signAsync(
            {userId, username, role},
            {
                secret: this.configService.getOrThrow<string>('REFRESH_SECRET'),
                expiresIn: '7d',
            }
        )
        // Hash token


        return {
            userId,
            accessToken,
            refreshToken
        }
    }

    async verify(token: string): Promise<object> {
        if(!token){
            throw new UnauthorizedException('Credentials required!')
        }

        const result = await this.jwtService.verifyAsync(token, {secret: this.configService.getOrThrow<string>('ACCESS_SECRET')})

        if(!result){
            throw new UnauthorizedException('Invalid or expired token!')
        }

        return {
            success: true,
            token
        }
    }
}