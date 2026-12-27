import { Request, Response, NextFunction, RequestHandler } from 'express';

// Express 4 does not catch errors of async handlers. Without this, one bad request stops the server.
export const asyncHandler = (handler: (req: Request, res: Response) => Promise<void>): RequestHandler =>
    (req, res, next) => {
        handler(req, res).catch(next);
    };

// Express recognizes an error handler by its four parameters
export const errorHandler = (err: Error & { status?: number }, req: Request, res: Response, next: NextFunction): void => {
    if (res.headersSent) {
        next(err);
        return;
    }
    const status = err.status ?? 500;
    if (status >= 500) console.error('❌ Request failed:', err);
    res.status(status).json({ message: status >= 500 ? 'Internal server error' : 'Invalid request' });
};
