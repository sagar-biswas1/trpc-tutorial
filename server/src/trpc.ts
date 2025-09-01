import { initTRPC, TRPCError } from "@trpc/server";
import { CreateExpressContextOptions } from "@trpc/server/dist/adapters/express.cjs";
import { createContext } from "./context";

type Context = Awaited<ReturnType<typeof createContext>>;

export const t = initTRPC.context<Context>().create();

const isAdminMiddleware = t.middleware(async ({ ctx, next }) => {
    if (!ctx.isAdmin) {
        throw new TRPCError({
            code: 'UNAUTHORIZED',
            message: 'You must be an admin to access this resource'
        });
    }

    return next({
        ctx: {
            ...ctx,
            user: ctx.user // Use the actual user from context
        }
    });
});

export const adminProcedure = t.procedure.use(isAdminMiddleware);