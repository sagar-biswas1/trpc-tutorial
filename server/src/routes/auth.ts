import { TRPCError } from '@trpc/server';
import { t } from '../trpc';
import { z } from 'zod';
import { createToken } from '../utils/jwt';

// In a real app, you'd use a proper database
const users = new Map<string, { id: string; email: string; password: string; isAdmin: boolean }>();

export const authRouter = t.router({
    register: t.procedure
        .input(z.object({
            email: z.string().email(),
            password: z.string().min(6),
        }))
        .mutation(async ({ input }) => {
            // Check if user exists
            const existingUser = Array.from(users.values()).find(u => u.email === input.email);
            if (existingUser) {
                throw new TRPCError({
                    code: 'CONFLICT',
                    message: 'User already exists'
                });
            }

            const id = Math.random().toString(36).substring(7);
            users.set(id, {
                id,
                email: input.email,
                password: input.password, // In real app, hash the password!
                isAdmin: true
            });

            return {
                status: 'success',
                message: 'User registered successfully'
            };
        }),

    login: t.procedure
        .input(z.object({
            email: z.string().email(),
            password: z.string()
        }))
        .mutation(async ({ input }) => {
            const user = Array.from(users.values()).find(u => u.email === input.email);

            if (!user || user.password !== input.password) {
                throw new TRPCError({
                    code: 'UNAUTHORIZED',
                    message: 'Invalid credentials'
                });
            }

            const token = createToken({
                userId: user.id,
                email: user.email,
                isAdmin: user.isAdmin
            });

            return {
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    isAdmin: user.isAdmin
                }
            };
        })
});
