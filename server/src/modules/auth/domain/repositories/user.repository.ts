import { User } from "../entities/user.entity.js";

export interface IUserRepository {
    findById(id: string): Promise<User | null>;

    findByEmailOrUsername(
        identifier: string,
    ): Promise<User | null>;

    create(user: User): Promise<User>;

    update(user: User): Promise<void>;

    delete(id: string): Promise<void>;
}