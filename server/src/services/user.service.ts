import { TRPCError } from '@trpc/server';
import db from '../db/database';
import { User } from '../models/user.model';

export class UserService {
    static async findByEmail(email: string): Promise<User | undefined> {
        return db.get('users')
            .find({ email })
            .value();
    }

    static async findById(id: string): Promise<User | undefined> {
        return db.get('users')
            .find({ id })
            .value();
    }

    static async create(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
        const newUser: User = {
            ...user,
            id: Math.random().toString(36).substring(7),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        db.get('users')
            .push(newUser)
            .write();

        return newUser;
    }

    static async update(id: string, updates: Partial<User>): Promise<User> {
        const user = await this.findById(id);
        if (!user) {
            throw new TRPCError({
                code: 'NOT_FOUND',
                message: 'User not found'
            });
        }

        const updatedUser = {
            ...user,
            ...updates,
            updatedAt: new Date().toISOString()
        };

        db.get('users')
            .find({ id })
            .assign(updatedUser)
            .write();

        return updatedUser;
    }

    static async list(page: number = 1, limit: number = 10): Promise<{ users: User[], total: number }> {
        const users = db.get('users').value();
        const start = (page - 1) * limit;
        const end = start + limit;

        return {
            users: users.slice(start, end),
            total: users.length
        };
    }

    static async updateStatus(id: string, status: User['status']): Promise<User> {
        return this.update(id, { status });
    }
}
