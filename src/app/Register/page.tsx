"use client";

import { FieldGroup, FieldError, Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, registerSchemaType } from "../../schema/register.Schema";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { _isoDuration } from "zod/v4/core";


export default function Register() {
  const router = useRouter();

  const form = useForm<registerSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: ""
    },
    resolver: zodResolver(registerSchema),
  });

  function handelRegister(values: registerSchemaType) {
    axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/signup", values)
      .then((res) => {
        console.log(res);

        if (res.data.message === "success") {
          toast.success("you register successfully", {
            duration: 3000,
            position: "top-center",
          });

          router.push("/Login");
        }
      })
      .catch((err) => {
        toast.error(err.response?.data?.message || "Something went wrong", {
          duration: 3000,
          position: "top-center",
        });
      });
  }



  return (
    <div className="w-[50%] mx-auto my-5">
      <h2 className="text-2xl font-semibold text-cyan-950 text-center mt-14 mb-6">Register Now</h2>

      <form onSubmit={form.handleSubmit(handelRegister)}>
        <FieldGroup>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field orientation="vertical" className="mb-6" data-invalid={fieldState.invalid}>
                <FieldLabel className="mb-2 block">
                  Name :
                </FieldLabel>
                <FieldContent>
                  <Input
                    {...field}
                    type="text"
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                    className="w-full"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </FieldContent>
              </Field>
            )}
          />
        </FieldGroup>

        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field orientation="vertical" className="mb-6" data-invalid={fieldState.invalid}>
                <FieldLabel className="mb-2 block">
                  email :
                </FieldLabel>
                <FieldContent>
                  <Input
                    {...field}
                    type="email"
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                    className="w-full"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </FieldContent>
              </Field>
            )}
          />
        </FieldGroup>

        <FieldGroup>
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field orientation="vertical" className="mb-6" data-invalid={fieldState.invalid}>
                <FieldLabel className="mb-2 block">
                  password :
                </FieldLabel>
                <FieldContent>
                  <Input
                    {...field}
                    type="password"
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                    className="w-full"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </FieldContent>
              </Field>
            )}
          />
        </FieldGroup>

        <FieldGroup>
          <Controller
            name="rePassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field orientation="vertical" className="mb-6" data-invalid={fieldState.invalid}>
                <FieldLabel className="mb-2 block">
                  rePassword :
                </FieldLabel>
                <FieldContent>
                  <Input
                    {...field}
                    type="password"
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                    className="w-full"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </FieldContent>
              </Field>
            )}
          />
        </FieldGroup>

        <FieldGroup>
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field orientation="vertical" className="mb-6" data-invalid={fieldState.invalid}>
                <FieldLabel className="mb-2 block">
                  phone :
                </FieldLabel>
                <FieldContent>
                  <Input
                    {...field}
                    type="number"
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                    className="w-full"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </FieldContent>
              </Field>
            )}
          />
        </FieldGroup>

        <Button type="submit" className="bg-cyan-950  w-full my-4">  Register </Button>
      </form>
    </div>
  );
}