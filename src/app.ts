import dotenv from "dotenv";
import express from "express";
import path from "path";

import { errorHander } from "./utils";

import authRoutes from "./modules/auth/routes";
import userRoutes from "./modules/users/routes";
import outletRoutes from "./modules/outlets/routes";

const app = express();
dotenv.config();

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/outlets", outletRoutes);

app.use(errorHander);

export default app;
