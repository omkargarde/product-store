"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { addToCart } from "@/redux/slices/ProductSlice";
import { useAppDispatch } from "@/redux/store";
import { TProductData } from "@/types/product-data.types";
import Image from "next/image";

export default function ProductCard(
  props: Readonly<{
    product: TProductData;
  }>,
) {
  const { product } = props;
  const dispatch = useAppDispatch();

  return (
    <Card key={product.id}>
      <CardHeader>
        <CardTitle className="truncate text-xl">{product.name}</CardTitle>
        <CardDescription className="line-clamp-2 flex gap-1">
          {product.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Image
          src={product.image_link}
          width="200"
          height="200"
          className="mx-auto"
          alt={product.description}
        />
        <div>price: ${product.price}</div>
        <div>stock: {product.stock_quantity}</div>
        <Button
          onClick={() => {
            dispatch(addToCart({ id: product.id }));
            console.log("add to cart:", product.id);
          }}
          size="lg"
          className="w-full"
        >
          Add to cart
        </Button>
      </CardContent>
    </Card>
  );
}
