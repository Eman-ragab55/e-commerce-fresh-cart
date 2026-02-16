"use client";
import { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAllProducts } from "../../api/AllProducts.api";
import SingleProduct from "../_components/SingleProduct/SingleProduct";
// app/Products/page.tsx


// Loading animation component
function LoadingAnimation() {
  return (
    <div className="flex justify-center items-center ">
      <div className="spinner">
        <div className="cube1"></div>
        <div className="cube2"></div>
      </div>
    </div>
  );
}

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getProducts() {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to load products", error);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  if (loading) {
    return <LoadingAnimation />;
  }


if (!products || products.length === 0) {
  return <p className="text-center my-10 text-lg">No products found.</p>;
}


  return (
    <div className="container w-[90%] mx-auto">
      <div className="flex flex-wrap">
        {products.map((prod: any) => (
          <SingleProduct key={prod._id} product={prod} />
        ))}
      </div>
    </div>
  );
}