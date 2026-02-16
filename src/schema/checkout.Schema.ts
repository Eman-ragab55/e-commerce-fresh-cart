import { z } from "zod";

export const checkoutSchema = z.object({
  details: z
    .string()
    .min(3, "Details must be at least 3 characters"),

  phone: z
    .string()
    .min(11, "Phone number must be at least 11 digits"),

  city: z
    .string()
    .min(2, "City must be at least 2 characters"),

  paymentMethod: z
    .enum(["visa", "cash"])
    .refine((val) => val === "visa" || val === "cash", {
      message: "Please select a payment method",
    }),
});

export type checkoutSchemaType = z.infer<typeof checkoutSchema>;
