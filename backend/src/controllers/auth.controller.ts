import { prisma } from "../config/db";
import { users } from "@prisma/client";
import bcrypt from "bcrypt";
import { generateAccessToken } from "../utils/auth-utils";
import { Request, Response } from "express";

export async function register(req: Request, res: Response) {
  try {
    const { firstname, lastname, email, password } = req.body as {
      firstname: string;
      lastname: string;
      email: string;
      password: string;
    };

    const existing = await prisma.users.findUnique({ where: { email } });
    if (existing)
      return res.status(409).json({ message: "Email already used" });

    const hash = await bcrypt.hash(password, 10);

    const user = await prisma.users.create({
      data: {
        first_name: firstname,
        last_name: lastname,
        email,
        password_hash: hash,
      },
      select: { id: true, first_name: true, last_name: true, email: true },
    });

    return res.status(201).json(user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error de serveur" });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body as {
      email: string;
      password: string;
    };

    const user = await prisma.users.findUnique({
      where: { email },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        password_hash: true,
        role: true,
      },
    });

    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    const token = generateAccessToken({ id: user.id, email: user.email });

    await prisma.users.update({
      where: { id: user.id },
      data: {
        token: token,
      },
    });

    return res.status(200).json({
      token, // ✅ nom simple
      user: {
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur de serveur" });
  }
}

export async function deleteUser(req: Request, res: Response){
  try{
    const { id } = req.params as {id: string};
    const userId = parseInt(id);

    await prisma.users.delete({
      where: { id: userId},
    })
    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur de serveur"})
  }
}

export async function getAllUsers(req: Request, res: Response){
  try{
    let user:  users[];

    user = await prisma.users.findMany({});

    return res.status(200).json(user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur de serveur"});
  }
}

export async function modifyUser(req: Request, res: Response){
  try{
    const { userId, first_name, last_name, email, password}  = req.body as {
      userId: number,
      first_name?: string,
      last_name?: string,
      email?: string,
      password?: string
    };

    let hash: string | undefined;

    if(password){
      hash = await bcrypt.hash(password, 10);
    }


    await prisma.users.update({
      where: {id: userId},
      data: {
        first_name: first_name,
        last_name: last_name,
        email: email,
        password_hash: hash,
      }
    })
    return res.status(204).send()
  } catch (error) {
    return res.status(500).json({ error: "Erreur de serveur"})
  }
}