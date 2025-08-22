import express from "express";
import dotenv from "dotenv";
import cors from "cors"; 
import passport from "./src/config/passport.js";
import authRoutes from "./src/routes/auth.routes.js";
import protectedRoutes from "./src/routes/protected.routes.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: true, 
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"], 
  allowedHeaders: ["Content-Type", "Authorization"] 
}));

app.use(express.json());
app.use(passport.initialize());

app.use("/auth", authRoutes);
app.use("/api", protectedRoutes);

export default app;
