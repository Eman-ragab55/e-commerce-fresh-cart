import { getAllProducts } from "@/api/AllProducts.api";
import SingleProduct from "../SingleProduct/SingleProduct";
import { product } from "@/types/product.type";

export default async function AllProducts() {
  const products = await getAllProducts();

  return (
    <div className="container w-[80%] mx-auto mt-20">
      <div className="flex flex-wrap ">
        {products?.map((prod: product) => (
          <SingleProduct product={prod} key={prod._id} />
        ))}
      </div>
    </div>
  );
}
