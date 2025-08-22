import jwt from "jsonwebtoken";
import { findUserById } from "../repositories/user.repository.js";

export const authenticateJWT = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) return res.sendStatus(401);

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const user = await findUserById(decoded.id);
    
    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Erro na autenticação:", error);
    return res.status(403).json({ message: "Token inválido ou expirado" });
  }
};