import z from 'zod';
import { t } from '../trpc';


const userProcedure = t.procedure.input(z.object({
    id: z.number()
}))
export const userRouter = t.router({
    getUser: userProcedure.query(() => {
        return { id: 1, name: "John Doe" }
    }),
    update: userProcedure.input(z.object({
        name: z.string()
    })).output(z.object({
        status: z.string()
    })).mutation((req) => {
        console.log(req.ctx.req)
        return { status: `User with id ${req.input.id} updated to name ${req.input.name}` }
    })
})

