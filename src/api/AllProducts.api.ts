export async function getAllProducts() {
  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/products",
    {
      next: { revalidate: 60 },
    }
  );

  const result = await res.json();
  return result?.data || [];
}
