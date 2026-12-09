import { User as UserEntity } from
    '../../../domain/entities/user.entity.js';

import { UserRole } from
    '../../../domain/enums/user-role.enum.js';

import { User as PrismaUser } from '../../../../../infrastructure/databases/postgres/prisma/generated/client.js'

export class UserMapper {

    static toDomain(data: PrismaUser): UserEntity {
        return UserEntity.reconstitute({
            id: data.id,
            username: data.username,
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            passwordHash: data.passwordHash,
            address: data.address,
            role: data.role as UserRole,
            isVerified: data.isVerified,
            isActive: data.isActive,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
        });
    }

    static toPersistence(user: UserEntity) {
        return {
            id: user.id,
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            passwordHash: user.getPasswordHash(),
            address: user.address,
            role: user.getRole(),
            isVerified: user.isVerified,
            isActive: user.isActive,
        };
    }
}