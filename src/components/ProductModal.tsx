"use client";

import Image from "next/image";
import { Product } from "@/types/product";

export default function ProductModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div className="bg-white p-4 rounded-xl">
        <Image
          src={product.image}
          alt={product.name}
          width={500}
          height={500}
        />
      </div>
    </div>
  );
}
