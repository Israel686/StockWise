import express from "express";
import { productRouter } from "./modules/products/routes/products.routes.ts";

export const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/v1/products", productRouter);