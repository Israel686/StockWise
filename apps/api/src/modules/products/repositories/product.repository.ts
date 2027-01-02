import type { Product } from "../product.ts";

export interface ProductRepository{
    list(): Product[];
    findById(id: string): Product | undefined;
    findBySku(sku: string): Product | undefined;
    save(product: Product): void
}