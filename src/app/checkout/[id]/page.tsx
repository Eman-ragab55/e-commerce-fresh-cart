"use client";

import {
  FieldGroup,
  FieldError,
  Field,
  FieldContent,
  FieldLabel,
} from "../../../components/ui/field";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useParams } from "next/navigation";
import { toast } from "sonner";
import { checkoutSchema, checkoutSchemaType } from "../../../schema/checkout.Schema";
import { checkPayment } from "../../../CheckoutAction/checkout.action";
import { checkoutCash } from "../../../CheckoutAction/cash.action";
import { clearCart } from "@/CartAction/clearCart.action";

export default function Checkout() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const form = useForm<checkoutSchemaType>({
defaultValues: {
  details: "",
  phone: "",
  city: "",
  paymentMethod: "visa", // 👈 حطي قيمة افتراضية
},

    resolver: zodResolver(checkoutSchema),
  });

  const {
    handleSubmit,
    control,
    setValue,
    formState: { isSubmitting },
  } = form;

  async function handelcheckout(values: checkoutSchemaType) {
    try {
      // 💳 Visa Payment
      if (values.paymentMethod === "visa") {
        const res = await checkPayment(
          id,
          "http://localhost:3000/",
          values
        );

        if (res.status === "success") {
          router.push(res.session.url);
        } else {
          toast.error("Payment failed");
        }
      }

      // 💵 Cash On Delivery
      else if (values.paymentMethod === "cash") {
        const res = await checkoutCash(id, values);

        if (res.status === "success") {
          await clearCart();
          toast.success("Order placed successfully!");
          router.push("/allorders");
        } else {
          toast.error(res.message || "Checkout failed");
        }
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error("Something went wrong");
    }
  }

  return (
    <div className="w-[50%] mx-auto my-5">
      <h2 className="text-2xl font-semibold text-center mt-14 mb-6">
        Checkout
      </h2>

      <form onSubmit={handleSubmit(handelcheckout)}>
        {/* Details */}
        <FieldGroup>
          <Controller
            name="details"
            control={control}
            render={({ field, fieldState }) => (
              <Field
                orientation="vertical"
                className="mb-6"
                data-invalid={fieldState.invalid}
              >
                <FieldLabel>Details</FieldLabel>
                <FieldContent>
                  <Input {...field} type="text" className="w-full" />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </FieldContent>
              </Field>
            )}
          />
        </FieldGroup>

        {/* Phone */}
        <FieldGroup>
          <Controller
            name="phone"
            control={control}
            render={({ field, fieldState }) => (
              <Field
                orientation="vertical"
                className="mb-6"
                data-invalid={fieldState.invalid}
              >
                <FieldLabel>Phone</FieldLabel>
                <FieldContent>
                  <Input {...field} type="number" className="w-full" />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </FieldContent>
              </Field>
            )}
          />
        </FieldGroup>

        {/* City */}
        <FieldGroup>
          <Controller
            name="city"
            control={control}
            render={({ field, fieldState }) => (
              <Field
                orientation="vertical"
                className="mb-6"
                data-invalid={fieldState.invalid}
              >
                <FieldLabel>City</FieldLabel>
                <FieldContent>
                  <Input {...field} type="text" className="w-full" />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </FieldContent>
              </Field>
            )}
          />
        </FieldGroup>

        {/* Buttons */}
        <div className="flex gap-4 mt-6">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-black text-white w-1/2"
            onClick={() => setValue("paymentMethod", "visa")}
          >
            {isSubmitting ? "Processing..." : "Pay with Visa"}
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-emerald-600 text-white w-1/2"
            onClick={() => setValue("paymentMethod", "cash")}
          >
            {isSubmitting ? "Processing..." : "Cash on Delivery"}
          </Button>
        </div>
      </form>
    </div>
  );
}
