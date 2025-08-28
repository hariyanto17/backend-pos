import express from "express";
import dotenv from "dotenv";
import path from "path";

import authRoutes from "./modules/auth/routes";
import companyRoutes from "./modules/companies/routes";
import productCategory from "./modules/category/routes";
import productRoutes from "./modules/products/routes";
import transactionRoutes from "./modules/transactions/routes";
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

app.use("/api/company", companyRoutes);

app.use(errorHander);

export default app;
