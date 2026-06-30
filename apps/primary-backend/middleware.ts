import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
export function authMiddleware(req: Request, res: Response, next: NextFunction) {
    
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];
    

    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const decoded = jwt.verify(token, process.env.JWT_PUBLIC_KEY!,{
        algorithms: ['RS256']
    });

    if(!decoded) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const userId = (decoded as any).sub;
    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    req.userId = userId;
    next();
}