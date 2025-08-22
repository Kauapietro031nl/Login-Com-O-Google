import { v4 as uuidv4 } from "uuid";
import jwt from "jsonwebtoken";
import {
  findUserByGoogleId,
  createUser,
} from "../repositories/user.repository.js";

export const handleGoogleAuth = async (userData) => {
  let user = await findUserByGoogleId(userData.googleId);

  if (!user) {
    const id = uuidv4();
    await createUser(id, userData.email, userData.name, userData.googleId);
    user = { id, ...userData };
  }

  const token = jwt.sign(
    { 
      id: user.id, 
      email: user.email,
      name: user.name 
    }, 
    process.env.JWT_SECRET, 
    {
      expiresIn: "1h",
    }
  );

  return { token, user };
};