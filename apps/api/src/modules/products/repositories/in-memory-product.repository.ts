import { th } from "zod/locales";
import type { Product } from "../product.ts";
import type { ProductRepository } from "./product.repository.ts";

export class InMemoryRepository implements ProductRepository{
    private readonly products: Product[] = [];

    list(): Product[] {
        return [...this.products]
    }

    findById(id: string): Product | undefined {
        return this.products.find((product) => product.id === id)
    }

    findBySku(sku: string): Product | undefined {
        return this.products.find((product) => product.sku === sku)
    }

    save(product: Product): void {
        const index = this.products.findIndex((item) => item.id === product.id)

        if(index === -1){
            this.products.push(product);
            return;
        }

        this.products[index] = product;
    }
}