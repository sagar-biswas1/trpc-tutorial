import { CreateExpressContextOptions } from "@trpc/server/dist/adapters/express.cjs";

export function createContext({ req, res }: CreateExpressContextOptions) {
    return {
        isAdmin: false,
        req, res
    }
}