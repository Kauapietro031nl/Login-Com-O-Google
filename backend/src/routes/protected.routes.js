import { Router } from "express";
import { authenticateJWT } from "../middlewares/auth.middlewares.js";

const router = Router();

router.get("/profile", authenticateJWT, (req, res) => {
  res.json({
    message: "Acesso autorizado",
    user: {
      id: req.user.id,
      email: req.user.email,
      name: req.user.name,
      googleId: req.user.googleId,
      created_at: req.user.created_at
    }
  });
});

export default router;