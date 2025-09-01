import { initTRPC, TRPCError } from "@trpc/server";
import { createContext } from "./context";

export const t = initTRPC.context<ReturnType<typeof createContext>>().create();


const isAdminMiddleware = t.middleware(({ ctx, next }) => {
    if (!ctx.isAdmin) {
        throw new TRPCError({ code: 'UNAUTHORIZED', message: 'You must be an admin to access this resource' })
    }
    return next({
        ctx: {
            ...ctx,
            user: {
                id: 1,
                name: 'Admin User'
            }
        }
    })
})

export const adminProcedure = t.procedure.use(isAdminMiddleware);