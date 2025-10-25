import { NextFunction, Request, Response } from "express";
import { prisma } from "../config/db"

export async function adminCheck(req: Request, res: Response, next: NextFunction) {    
    try{
        const userId = res.locals.user?.id as number

        const user = await prisma.users.findUnique({
            where: {
                id: userId,
            },
            select: {
                role: true,
            }
        });

        if(!user) return res.status(404).json({ message: "Utilisateur non trouvé"});
        
        if(user.role !== 'admin'){
            return res.status(403).json({ message: "Accés refusé: pas les droit admin"});
        }

        next();
    } catch (error) {
        return res.status(500).json({ error: "Erreur de serveur"});
    }
}