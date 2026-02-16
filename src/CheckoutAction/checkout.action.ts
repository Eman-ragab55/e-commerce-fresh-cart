"use server";

import { checkoutSchemaType } from "@/schema/checkout.Schema";
import GetMyToken from "../Utillities/GetMyToken";

export async function checkPayment(
  cartId: string,
  url: string,
  formValues: checkoutSchemaType
) {
  const token = await GetMyToken();

  if (!token) {
    throw new Error("You should be logged in first to complete payment");
  }

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`,
    {
      method: "POST",
      headers: {
        token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        shippingAddress: formValues,
      }),
    }
  );

  const payload = await res.json();
  return payload;
}
