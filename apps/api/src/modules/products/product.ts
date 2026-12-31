export type Product = {
  id: string;
  sku: string;
  name: string;
  minimumStock: number;
  safetyStock: number;
  currentStock: number;
};