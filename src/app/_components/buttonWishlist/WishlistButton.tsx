// src/app/_components/buttonWishlist/WishlistButton.tsx
"use client";

import { useState, useEffect } from "react";
import addToWishlist from "../../../WishlistAction/addToWishlist.action";
import { removeFromWishlist } from "../../../WishlistAction/removeFromWishlist";
import { toast } from "sonner";
import { useWishlist } from "../../../context.wishlist/wishlistContext";
interface WishlistButtonProps {
  productId: string;
}

export default function WishlistButton({ productId }: WishlistButtonProps) {
  const { wishlistIds, refreshWishlist } = useWishlist();
  const [loading, setLoading] = useState(false);

  const inWishlist = wishlistIds.includes(productId);

  const handleClick = async () => {
    setLoading(true);

    if (inWishlist) {
      const res = await removeFromWishlist(productId);
      if (res.status === "success") {
        toast.success("Removed from wishlist");
        refreshWishlist();
      }
    } else {
      const res = await addToWishlist(productId);
      if (res.status === "success") {
        toast.success("Added to wishlist");
        refreshWishlist();
      }
    }

    setLoading(false);
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="transition duration-200"
    >
      <i
        className={`fa-solid fa-heart text-xl ${
          inWishlist ? "text-red-500" : "text-gray-400"
        } hover:scale-110`}
      ></i>
    </button>
  );
}
