import dotenv from "dotenv";
import express from "express";
import path from "path";

import { errorHander } from "./utils";

import authRoutes from "./modules/auth/routes";
import productCategory from "./modules/categories/routes";
import KitchenRoutes from "./modules/kitchen/routes";
import midtransRoutes from "./modules/midtrans/routes";
import productExtraRoutes from "./modules/productExtra/routes";
import productExtraOptionsRoutes from "./modules/productExtraOptions/routes";
import productRoutes from "./modules/products/routes";
import tableRoutes from "./modules/tables/routes";
import transactionRoutes from "./modules/transactions/routes";
import ProductKitchenRoutes from "./modules/productKitchen/routes";
import userRoutes from "./modules/users/routes";
import reportRoutes from "./modules/report/rautes";

const app = express();
dotenv.config();

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/auth", authRoutes);
app.use("/api/categories", productCategory);
app.use("/api/extra-groups/products", productExtraRoutes);
app.use("/api/options/extra-groups/products", productExtraOptionsRoutes);
app.use("/api/products", productRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tables", tableRoutes);
app.use("/api/kitchen", KitchenRoutes);
app.use("/api/product-kitchen", ProductKitchenRoutes);
app.use("/api/midtrans", midtransRoutes);
app.use("/api/report", reportRoutes);

app.use(errorHander);

export default app;
