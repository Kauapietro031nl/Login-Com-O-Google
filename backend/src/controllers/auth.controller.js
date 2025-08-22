import { handleGoogleAuth } from "../services/auth.service.js";

export const googleCallback = async (req, res) => {
  try {
    const { token, user } = await handleGoogleAuth(req.user);
    
    res.redirect(`${process.env.FRONT_END_URL}/login?token=${token}`);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro na autenticação" });
  }
};