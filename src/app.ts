import dotenv from "dotenv";
import express from "express";
import path from "path";

import authRoutes from "./modules/auth/routes";
import productCategory from "./modules/categories/routes";
import productRoutes from "./modules/products/routes";
import transactionRoutes from "./modules/transactions/routes";
import userRoutes from "./modules/users/routes";
import tableRoutes from "./modules/tables/routes";
import { errorHander } from "./utils";

const app = express();
dotenv.config();

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/auth", authRoutes);
app.use("/api/category", productCategory);
app.use("/api/products", productRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/company/employe", userRoutes);
app.use("/api/tables", tableRoutes);

app.use(errorHander);

export default app;
