import jwt from "jsonwebtoken";

type Payload = { id: number; email: string };

export function generateAccessToken(payload: Payload) {
  const secret = process.env.TOKEN_SECRET!;
  return jwt.sign(payload, secret, { expiresIn: "7d" });
}
