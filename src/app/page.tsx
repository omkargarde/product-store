import { productsData } from "@/data/product-data";
import { TProductsData } from "@/types/product-data.types";
import ProductGrid from "../components/custom/ProductGrid";

export default function Home() {
  const products: TProductsData = productsData;
  const filteredProduct = products;
  return (
    <div className="mx-4 gap-2">
      <h1 className="py-4 text-5xl md:text-4xl">Products</h1>
      <ProductGrid products={filteredProduct} />
    </div>
  );
}
