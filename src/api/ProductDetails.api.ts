export async function getProductDetails(id: string) {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch product details");
  }

  const result = await res.json();
  return result.data;
}