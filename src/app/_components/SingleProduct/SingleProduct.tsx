"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import Link from "next/link";
import Image from "next/image";
import AddBtn from "../AddBtn/AddBtn";
import WishlistButton from "../buttonWishlist/WishlistButton";

export default function SingleProduct({
  product,
}: {
  product: {
    sold?: number;
    images: string[];
    subcategory: Subcategory[];
    ratingsQuantity: number;
    _id: string;
    title: string;
    slug: string;
    description: string;
    quantity: number;
    price: number;
    imageCover: string;
    category: Category;
    brand: Brand;
    ratingsAverage: number;
    createdAt: string;
    updatedAt: string;
    id: string;
    priceAfterDiscount?: number;
    availableColors?: any[];
  };
}) {
  return (
    <div className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 2xl:w-1/5 p-2">
      <Card className="relative p-2 hover:shadow-lg transition-shadow duration-200">
        
        {/* ❤️ Heart فوق الصورة */}
        <div className="absolute top-2 right-2 z-10 bg-white p-1 rounded-full shadow-md">
          <WishlistButton productId={product._id} />
        </div>

        <Link href={`/Products/${product._id}`}>
          <CardHeader>
            <CardTitle>
              <Image
                src={product.imageCover}
                alt={product.title}
                width={150}
                height={150}
                className="w-full h-40 object-cover rounded-md"
              />
            </CardTitle>
            <CardDescription className="text-emerald-400 font-semibold text-sm mt-1">
              {product.category.name}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <p className="text-lg font-semibold line-clamp-1">
              {product.title}
            </p>
          </CardContent>

          <CardFooter>
            <div className="flex justify-between w-full">
              <span className="font-bold text-amber-600">{product.price} EGP</span>
            </div>
          </CardFooter>
        </Link>

        {/* Add to Cart Button */}
        <div className="mt-2">
          <AddBtn id={product._id} />
        </div>
      </Card>
    </div>
  );
}

// الأنواع المساعدة
export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}
