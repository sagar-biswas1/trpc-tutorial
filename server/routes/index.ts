import { adminProcedure, t } from '../trpc';
import { userRouter } from './users';
export const appRouter = t.router({
    sayHi: t.procedure.query(() => {
        return 'Hi there!';
    }),
    logToServerSide: t.procedure.input((val: unknown) => {
        if (typeof val === 'string') return val;
        throw new Error(`Invalid input: ${typeof val}`);
    }).mutation((req) => {
        console.log(req.input);
        return { status: 'Logged to server console' };
    }),
    users: userRouter,
    admin: adminProcedure.query(({ ctx }) => {
        console.log(ctx)
        return { message: "You are an admin", user: adminProcedure }
    })
})

