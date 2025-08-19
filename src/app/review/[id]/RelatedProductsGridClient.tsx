"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import { useWishlist } from "@/hooks/use-wishlist";
import type { Product } from "@/types";
import React from "react";

interface Props {
  products: Product[];
}

export default function RelatedProductsGridClient({ products }: Props) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const toggleWishlist = (product: Product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="bg-transparent p-0">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-medium text-gray-900">Shop this post</h3>
        <span className="text-xs text-gray-400">Paid links</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5">
        {products.map((p) => (
          <div key={p.id} className="group">
            <div className="relative">
              <a
                href={p.redirectLink || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="relative w-full aspect-square">
                  <div className="absolute inset-0 p-3 sm:p-4 md:p-5 lg:p-6">
                    {p.images && p.images.length > 0 ? (
                      <Image
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-50 flex items-center justify-center text-gray-400 text-xs rounded-md">
                        No image
                      </div>
                    )}
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleWishlist(p);
                }}
                aria-label={isInWishlist(p.id) ? "Remove from wishlist" : "Add to wishlist"}
                className="absolute top-2 right-2 p-1 rounded-full bg-white/70 hover:bg-white shadow-sm"
              >
                <Heart
                  className={
                    "w-4 h-4 transition-colors " +
                    (isInWishlist(p.id)
                      ? "text-red-500 fill-current"
                      : "text-gray-400 group-hover:text-gray-600")
                  }
                />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
