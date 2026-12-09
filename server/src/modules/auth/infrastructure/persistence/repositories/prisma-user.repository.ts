import { Injectable } from '@nestjs/common';

import { PrismaService } from
    '../../../../../infrastructure/databases/postgres/prisma/prisma.service.js';

import { IUserRepository } from
    '../../../domain/repositories/user.repository.js';

import { User } from
    '../../../domain/entities/user.entity.js';

import { UserMapper } from '../mappers/user.mapper.js';

@Injectable()
export class PrismaUserRepo implements IUserRepository {

    constructor(
        private readonly prisma: PrismaService,
    ) {}

    async findById(id: string): Promise<User | null> {
        const user = await this.prisma.user.findUnique({
            where: { id },
        });

        return user ? UserMapper.toDomain(user) : null;
    }

    async findByEmailOrUsername(
        identifier: string,
    ): Promise<User | null> {

        const user = await this.prisma.user.findFirst({
            where: {
                OR: [
                    { email: identifier },
                    { username: identifier },
                ],
            },
        });

        return user ? UserMapper.toDomain(user) : null;
    }

    async create(user: User): Promise<User> {
        const created = await this.prisma.user.create({
            data: UserMapper.toPersistence(user),
        });

        return UserMapper.toDomain(created);
    }

    async update(user: User): Promise<void> {
        await this.prisma.user.update({
            where: { id: user.id },
            data: {
                username: user.username,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                passwordHash: user.getPasswordHash(),
                address: user.address,
                role: user.getRole(),
                isVerified: user.isVerified,
                isActive: user.isActive,
            },
        });
    }

    async delete(id: string): Promise<void> {
        await this.prisma.user.delete({
            where: { id },
        });
    }
}