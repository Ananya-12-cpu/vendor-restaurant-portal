export interface Category {
  id: string;
  parentId: string | null;
  name: string;
  slug: string;
  sortOrder: number;
  active: boolean;
  children: string[];
}

export interface Sku {
  id: string;
  name: string;
  uom: string;
  packSize: number;
  barcode: string | null;
  imageUrl: string | null;
  status: string;
  isAvailable: boolean;
  listPrice: number;
  mrp: number;
}

export interface Product {
  id: string;
  name: string;
  brandId: string | null;
  brandName: string;
  categoryId: string;
  description: string | null;
  vegFlag: boolean;
  hsnCode: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  skus: Sku[];
}
