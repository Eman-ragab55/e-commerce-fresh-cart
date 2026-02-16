// src/app/wishlist/page.tsx
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { WishlistProvider, useWishlist } from "../../context.wishlist/wishlistContext";
import addToWishlist from "../../../src/WishlistAction/addToWishlist.action";
import { removeFromWishlist } from "../../../src/WishlistAction/removeFromWishlist";

interface WishlistButtonProps {
  productId: string;
  initialInWishlist?: boolean;
}

// 💖 مكون الزرار بعد التغليف
function WishlistButton({ productId, initialInWishlist = false }: WishlistButtonProps) {
  const [inWishlist, setInWishlist] = useState(initialInWishlist);
  const [loading, setLoading] = useState(false);
  const { refreshWishlist } = useWishlist(); // تحديث الـ count

  const handleClick = async () => {
    setLoading(true);

    if (inWishlist) {
      const res = await removeFromWishlist(productId);
      if (res.status === "success") {
        toast.success("Removed from wishlist", { position: "top-center" });
        setInWishlist(false);
        refreshWishlist();
      } else {
        toast.error(res.message || "Failed to remove");
      }
    } else {
      const res = await addToWishlist(productId);
      if (res.status === "success") {
        toast.success("Added to wishlist", { position: "top-center" });
        setInWishlist(true);
        refreshWishlist();
      } else {
        toast.error(res.message || "Failed to add");
      }
    }

    setLoading(false);
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`px-4 py-2 rounded-md font-medium ${
        inWishlist ? "bg-red-600 text-white" : "bg-emerald-500 text-white"
      } ${loading ? "opacity-50 cursor-not-allowed" : "hover:opacity-80"}`}
    >
      {inWishlist ? "♥" : "♡"} Wishlist
    </button>
  );
}

// 💎 الصفحة نفسها بعد التغليف
export default function WishlistPage() {
  return (
    <WishlistProvider>
      <div className="w-full p-4">
        <h1 className="text-2xl font-bold mb-4">My Wishlist</h1>

        {/* مثال على استخدام الـ WishlistButton */}
        <WishlistButton productId="12345" initialInWishlist={true} />
        <WishlistButton productId="67890" />
      </div>
    </WishlistProvider>
  );
}
