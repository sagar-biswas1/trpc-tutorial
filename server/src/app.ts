import express from 'express';
import cors from 'cors';
import { initTRPC } from '@trpc/server';
import { createExpressMiddleware } from '@trpc/server/adapters/express';
import { appRouter } from './routes';
import { createContext } from './context';
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());



app.use('/trpc', createExpressMiddleware({
    router: appRouter,
    async createContext(opts) {
        return await createContext(opts);
    }
}),
)
// Test route
app.get('/', (req, res) => {
    res.json({ message: 'Hello from TypeScript server!' });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

export type AppRouter = typeof appRouter;