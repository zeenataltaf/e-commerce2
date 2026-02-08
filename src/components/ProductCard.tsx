"use client";

import Image from "next/image";
import { Product } from "@/types/product";
import { useState } from "react";
import ProductModal from "./ProductModal";

export default function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className="bg-white rounded-xl shadow hover:shadow-xl transition cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <Image
          src={product.image}
          alt={product.name}
          width={300}
          height={300}
          className="rounded-t-xl"
        />
        <div className="p-4">
          <h3 className="font-semibold">{product.name}</h3>
          <p className="text-primary font-bold">${product.price}</p>
        </div>
      </div>

      {open && <ProductModal product={product} onClose={() => setOpen(false)} />}
    </>
  );
}
