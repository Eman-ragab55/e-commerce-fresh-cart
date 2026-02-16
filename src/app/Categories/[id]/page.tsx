import Image from "next/image";
import Link from "next/link";


export async function generateMetadata({ params }: { params: { id: string } }) {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/categories/${params.id}`
  );
  const data = await res.json();

  return {
    title: data.data.name,
    description: `Browse products in ${data.data.name}`,
  };
}

async function getCategories() {
  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/categories",
    {
      next: { revalidate: 60 },
    }
  );

  return res.json();
}

export default async function CategoriesPage() {
  const data = await getCategories();

  return (
    <div className="w-11/12 mx-auto my-10">
      <h1 className="text-3xl font-bold text-emerald-600 text-center mb-8">
        All Categories
      </h1>

      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
        {data.data.map((category: any) => (
          <Link
            key={category._id}
            href={`/categories/${category._id}`}
            className="bg-white shadow rounded-xl overflow-hidden hover:shadow-lg transition"
          >
            <div className="relative w-full h-60">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover"
              />
            </div>
            <h2 className="text-center py-4 font-semibold text-lg">
              {category.name}
            </h2>
          </Link>
        ))}
      </div>
    </div>
  );
}