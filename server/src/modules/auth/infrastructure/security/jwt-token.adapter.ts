
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { createHash } from 'node:crypto';

import type { ITokenGenerator } from '../../application/ports/token-generator.port.js';
import { GeneratedTokens } from '../../application/ports/generated-token.js';

@Injectable()
export class JwtTokenAdapter implements ITokenGenerator {
    constructor(
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ) { }

    async generate(
        userId: string,
        username: string | null,
        role: string,
    ): Promise<GeneratedTokens> {
        if (!userId || !role) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const accessToken = await this.jwtService.signAsync(
            { userId, username, role },
            {
                secret: this.configService.getOrThrow<string>('ACCESS_SECRET'),
                expiresIn: '15m',
                algorithm: 'HS256',
            },
        );

        const refreshToken = await this.jwtService.signAsync(
            { userId },
            {
                secret: this.configService.getOrThrow<string>('REFRESH_SECRET'),
                expiresIn: '7d',
                algorithm: 'HS256',
            },
        );

        const refreshTokenHash = createHash('sha256')
            .update(refreshToken)
            .digest('hex');

        return {
            accessToken,
            refreshToken,
            refreshTokenHash,
        };
    }

    async verifyAccessToken(token: string) {
        if (!token) {
            throw new UnauthorizedException('Invalid token');
        }

        try {
            return await this.jwtService.verifyAsync(token, {
                secret: this.configService.getOrThrow<string>('ACCESS_SECRET'),
                algorithms: ['HS256'],
            });
        } catch {
            throw new UnauthorizedException('Invalid or expired token');
        }
    }

    async verifyRefreshToken(token: string) {
        if (!token) {
            throw new UnauthorizedException('Invalid token');
        }

        try {
            return await this.jwtService.verifyAsync(token, {
                secret: this.configService.getOrThrow<string>('REFRESH_SECRET'),
                algorithms: ['HS256'],
            });
        } catch {
            throw new UnauthorizedException('Invalid or expired token');
        }
    }

    hashToken(token: string): string {
        return createHash('sha256')
            .update(token)
            .digest('hex');
    }
}
