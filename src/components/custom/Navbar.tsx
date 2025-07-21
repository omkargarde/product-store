"use client";

import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/redux/store";
import Link from "next/link";

export default function Navbar() {
  const cartItems = useAppSelector((state) => state.products.cart);
  const totalItems = cartItems.reduce(
    (total, item) => total + (item.cart_quantity || 1),
    0,
  );

  return (
    <nav className="rounded-2xl border p-4">
      <ul className="flex items-center justify-between">
        <li>
          <Link href="/" className="text-2xl">
            LOGO
          </Link>
        </li>
        <li>
          <Link href="/cart">
            <Button>Cart: {totalItems}</Button>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
