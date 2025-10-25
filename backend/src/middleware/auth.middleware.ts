import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";

export async function authToken(req: Request, res: Response, next: NextFunction) {
    const autHeader = req.headers['authorization'];
    const token = autHeader && autHeader.split(' ')[1];

    if (!token) return res.status(401).json({ message: "Token manquant"});

    try{
        const secret = process.env.TOKEN_SECRET;
        if (!secret) {
            return res.status(500).json({ error: "Secret token non configuré" });
        }
        const decoded = jwt.verify(token, secret);
        res.locals.user = decoded;
        next();
    } catch (error) {
        return res.status(500).json({ error: "Erreur du serveur"});
    }
}