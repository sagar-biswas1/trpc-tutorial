import { TRPCError } from '@trpc/server';
import { t } from '../trpc';
import { z } from 'zod';

// Middleware to check if user is authenticated
const isAuthenticated = t.middleware(({ ctx, next }) => {
    if (!ctx.req.headers.authorization) {
        throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Missing authentication token' });
    }
    // In a real app, verify the token
    return next({
        ctx: {
            ...ctx,
            userId: 'dummy-user-id' // In real app, get this from token
        }
    });
});

const protectedProcedure = t.procedure.use(isAuthenticated);

export const userRouter = t.router({
    profile: protectedProcedure.query(({ ctx }) => {
        return {
            id: ctx.userId,
            email: 'user@example.com',
            name: 'John Doe'
        };
    }),

    updateProfile: protectedProcedure
        .input(z.object({
            name: z.string().optional(),
            email: z.string().email().optional()
        }))
        .mutation(({ input, ctx }) => {
            // In a real app, update user in database
            return {
                status: 'success',
                message: 'Profile updated successfully',
                updates: input
            };
        }),

    changePassword: protectedProcedure
        .input(z.object({
            currentPassword: z.string(),
            newPassword: z.string().min(6)
        }))
        .mutation(({ input, ctx }) => {
            // In a real app, verify current password and update
            return {
                status: 'success',
                message: 'Password changed successfully'
            };
        })
});
