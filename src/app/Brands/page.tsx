import Image from "next/image";
import Link from "next/link";

async function getBrands() {
  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/brands",
    { next: { revalidate: 60 } }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch brands");
  }

  return res.json();
}

export default async function BrandsPage() {
  const data = await getBrands();

  return (
    <div className="w-11/12 mx-auto my-10">
      <h1 className="text-3xl font-bold text-cyan-950 text-center mb-8 mt-15">
        All Brands
      </h1>

      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
        {data.data.map((brand: any) => (
          <Link
            key={brand._id}
            href={`/brands/${brand._id}`}
            className="bg-cyan-950 shadow rounded-xl overflow-hidden hover:bg-cyan-900 transition duration-300"
          >
            <div className="relative w-full h-60 bg-white flex items-center justify-center">
              <Image
                src={brand.image}
                alt={brand.name}
                width={150}
                height={150}
                className="object-contain"
              />
            </div>

            <h2 className="text-center py-4 font-semibold text-lg text-white">
              {brand.name}
            </h2>
          </Link>

        ))}
      </div>
    </div>
  );
}