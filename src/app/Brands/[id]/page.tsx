import Image from "next/image";

async function getBrand(id: string) {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/brands/${id}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch brand");
  }

  return res.json();
}

async function getBrandProducts(id: string) {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?brand=${id}`
  );

  return res.json();
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}) {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/brands/${params.id}`
  );
  const data = await res.json();

  return {
    title: data.data.name,
    description: `Browse products from ${data.data.name}`,
  };
}

export default async function BrandDetails({
  params,
}: {
  params: { id: string };
}) {
  const brand = await getBrand(params.id);
  const products = await getBrandProducts(params.id);

  return (
    <div className="w-11/12 mx-auto my-10">
      <div className="text-center mb-10">
        <div className="relative w-full h-60 mb-4">
          <Image
            src={brand.data.image}
            alt={brand.data.name}
            fill
            className="object-contain"
          />
        </div>

        <h1 className="text-3xl font-bold text-emerald-600">
          {brand.data.name}
        </h1>
      </div>

      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
        {products.data.length === 0 ? (
          <p className="text-center text-gray-500 col-span-full">
            No products found for this brand.
          </p>
        ) : (
          products.data.map((product: any) => (
            <div
              key={product._id}
              className="group border rounded-xl p-3 hover:shadow-lg transition"
            >
              <div className="relative w-full h-48 overflow-hidden rounded-lg">
                <Image
                  src={product.imageCover}
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              <h2 className="mt-3 font-semibold line-clamp-1">
                {product.title}
              </h2>

              <p className="text-emerald-600 font-bold mt-1">
                {product.price} EGP
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}