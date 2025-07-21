import { productsData } from "@/data/product-data";

export type TProductsData = typeof productsData;
export type TProductData = (typeof productsData)[number];
export type TCartProductData = TProductData & { cart_quantity: number };


