import { Router } from "express";
import { randomUUID } from "node:crypto";
import type { Product } from "../product.ts";
import { InMemoryRepository } from "../repositories/in-memory-product.repository.ts";
import type { Request, Response } from "express";


const products: Product[] = [];
export const productRouter = Router();
const repository = new InMemoryRepository()

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidStock(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

const editableFields = ["sku", "name", "minimumStock", "safetyStock"];

function hasUnknownField(body: Record<string, unknown>): boolean {
  return Object.keys(body).some((field) => !editableFields.includes(field));
}


productRouter.get("/", (_req: Request, res: Response) => {
    return res.status(200).json(repository.list());
});

productRouter.post("/", (req, res) => {
  const body: unknown = req.body;

  if (!isObject(body) || hasUnknownField(body)) {
    return res.status(400).json({ message: "Corpo ou campo inválido." });
  }

  const { sku, name, minimumStock = 0, safetyStock = 0 } = body;

  if (!isValidText(sku) || !isValidText(name)) {
    return res.status(400).json({ message: "Informe SKU e nome." });
  }

  if (!isValidStock(minimumStock) || !isValidStock(safetyStock)) {
    return res.status(400).json({ message: "Os estoques devem ser inteiros não negativos." });
  }

  if (repository.findBySku(sku.trim())) {
    return res.status(409).json({ message: "SKU já cadastrado." });
  }

  const product: Product = {
    id: randomUUID(),
    sku: sku.trim(),
    name: name.trim(),
    minimumStock,
    safetyStock,
    currentStock: 0,
  };

  repository.save(product)
  return res.status(201).json(product);
});

productRouter.get('/:id', (req, res) => {
    const product = repository.findById(req.params.id)
    
    if (!product) {
        return res.status(404).json({ message: "Produto não encontrado." });
    }

    return res.status(200).json(product);
})

productRouter.patch("/:id", (req, res) => {
  const product = repository.findById(req.params.id)

  if (!product) {
    return res.status(404).json({ message: "Produto não encontrado." });
  }

  const body: unknown = req.body;
  if (!isObject(body) || Object.keys(body).length === 0 || hasUnknownField(body)) {
    return res.status(400).json({ message: "Envie ao menos um campo editável válido." });
  }

  const updated = { ...product };

  if ("name" in body) {
    if (!isValidText(body.name)) {
      return res.status(400).json({ message: "Nome inválido." });
    }
    updated.name = body.name.trim();
  }

  if ("sku" in body) {
    if (!isValidText(body.sku)) {
      return res.status(400).json({ message: "SKU inválido." });
    }

    const sku = body.sku.trim();
    const existingProduct = repository.findBySku(sku);

    if (existingProduct && existingProduct.id !== product.id) {
      return res.status(409).json({ message: "SKU já cadastrado." });
    }

    updated.sku = sku;
  }

  for (const field of ["minimumStock", "safetyStock"] as const) {
    if (field in body) {
      const value = body[field];
      if (!isValidStock(value)) {
        return res.status(400).json({ message: `${field} deve ser inteiro não negativo.` });
      }
      updated[field] = value;
    }
  }

  repository.save(updated)
  return res.status(200).json(updated);
});