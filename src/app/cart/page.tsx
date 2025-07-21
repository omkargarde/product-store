"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppSelector } from "@/redux/store";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";
import {
  updateCartQuantity,
  removeFromCart,
  clearCart,
} from "@/redux/slices/ProductSlice";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { TCartProductData } from "@/types/product-data.types";

// This is the main page component that uses the client component
export default function CartPage() {
  const { cart } = useAppSelector((state) => state.products);

  return <CartContent cart={cart} />;
}

function CartContent({
  cart,
}: {
  readonly cart: ReadonlyArray<TCartProductData>;
}) {
  const dispatch = useDispatch();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleQuantityChange = (id: number, quantity: number) => {
    if (quantity < 1) return;
    dispatch(updateCartQuantity({ id, quantity }));
  };

  const handleRemoveItem = (id: number) => {
    dispatch(removeFromCart({ id }));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.cart_quantity,
    0,
  );

  if (!isClient) {
    return null; // Don't render anything on the server
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto p-6">
        <div className="py-12 text-center">
          <h1 className="mb-4 text-2xl font-bold">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">
            Looks like you haven&apos;t added any items to your cart yet.
          </p>
          <Link href="/">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Your Cart</h1>
        <Button variant="outline" onClick={handleClearCart}>
          Clear Cart
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-4 md:col-span-2">
          {cart.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <div className="relative h-48 w-full md:w-48">
                  <Image
                    src={item.image_link || "/placeholder.svg"}
                    alt={item.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="flex-1 p-6">
                  <CardHeader className="mb-4 p-0">
                    <CardTitle className="text-xl">{item.name}</CardTitle>
                    <p className="text-muted-foreground">
                      ${item.price.toFixed(2)}
                    </p>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center rounded-md border">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleQuantityChange(
                              item.id,
                              item.cart_quantity - 1,
                            )
                          }
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <Input
                          type="number"
                          min="1"
                          value={item.cart_quantity}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleQuantityChange(
                              item.id,
                              parseInt(e.target.value) || 1,
                            )
                          }
                          className="w-16 [appearance:textfield] text-center [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleQuantityChange(
                              item.id,
                              item.cart_quantity + 1,
                            )
                          }
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive"
                        onClick={() => handleRemoveItem(item.id)}
                      >
                        <Trash2 className="mr-1 h-4 w-4" />
                        Remove
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="md:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="mt-4 border-t pt-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <Button className="w-full" size="lg">
                Proceed to Checkout
              </Button>
              <div className="text-muted-foreground text-center text-sm">
                or
                <Link href="/" className="text-primary ml-1 underline">
                  continue shopping
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
