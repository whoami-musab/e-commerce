import * as argon2 from 'argon2'
import { IPasswordHasher } from '../../application/ports/password-hasher.port.js';
import { BadRequestException } from '@nestjs/common';

export class ArgonHasher implements IPasswordHasher {
    async hash(password: string): Promise<string> {
        if (!password) {
            // Check empty fields
            throw new BadRequestException('Password Required!.');
        }
        return argon2.hash(password, {
            type: argon2.argon2id
        })
    }
    async compare(hash: string, password: string): Promise<boolean> {
        if (!password || !hash) {
            // Check empty fields
            throw new BadRequestException('Password Required!.');
        }
        const isVerified = await argon2.verify(hash, password)
        if(!isVerified){
            throw new BadRequestException('Invalid Hash or Password!.');
        }
        return isVerified
    }
}