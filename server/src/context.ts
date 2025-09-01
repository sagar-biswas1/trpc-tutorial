import { CreateExpressContextOptions } from "@trpc/server/dist/adapters/express.cjs";
import { verifyToken } from './utils/jwt';
import { UserService } from './services/user.service';

export async function createContext({ req, res }: CreateExpressContextOptions) {
    let user = null;
    let isAdmin = false;

    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    if (authHeader) {
        const token = authHeader.split(' ')[1]; // Remove "Bearer " prefix
        if (token) {
            const payload = verifyToken(token);
            if (payload) {
                // Verify user still exists and is active
                const dbUser = await UserService.findById(payload.userId);
                if (dbUser && dbUser.status === 'active') {
                    user = dbUser;
                    isAdmin = payload.isAdmin;
                }
            }
        }
    }

    return {
        user,
        isAdmin,
        req,
        res
    };
}