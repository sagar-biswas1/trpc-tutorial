import { t } from '../trpc';
import { authRouter } from './auth';
import { userRouter } from './user';
import { adminRouter } from './admin';
import { healthRouter } from './health';

export const appRouter = t.router({
    auth: authRouter,
    user: userRouter,
    admin: adminRouter,
    health: healthRouter
});

