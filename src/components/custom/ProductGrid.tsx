import { TProductsData } from "@/types/product-data.types";
import ProductCard from "./ProductCard";

export default function ProductGrid(
  props: Readonly<{
    products: TProductsData;
  }>,
) {
  const { products } = props;
  return (
    <div className="grid gap-2 md:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
