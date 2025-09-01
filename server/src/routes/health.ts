import { t } from '../trpc';

export const healthRouter = t.router({
    check: t.procedure.query(() => {
        return {
            status: 'healthy',
            timestamp: new Date().toISOString(),
            uptime: process.uptime()
        };
    })
});
