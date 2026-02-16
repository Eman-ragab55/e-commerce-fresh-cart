"use client";

import { FieldGroup, FieldError, Field, FieldContent, FieldLabel } from "../../components/ui/field";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { redirect, useRouter } from "next/navigation";
import { toast } from "sonner";
import axios from "axios";

import { loginSchema, loginSchemaType } from "../../schema/login.Schema";
import { signIn } from "next-auth/react";
import { fa } from "zod/v4/locales";

export default function Login() {
  const router = useRouter();

  const form = useForm<loginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

   async function handelLogin(values: loginSchemaType) {
    let res =  await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl: "/",
    },)
    if (res?.ok) {
      toast.success("you logged successfully", {
        duration: 3000,
        position: "top-right",
      });

      window.location.href =  "/";
    
   
    }
    else {
      toast.error(res?.error, {
        duration: 3000,
        position: "top-right",
      });
    }

  } 

  return (
    <div className="w-[50%] mx-auto my-5">
      <h2 className="text-2xl text-cyan-950 font-semibold text-center mt-14 mb-6">Login</h2>

      <form onSubmit={form.handleSubmit(handelLogin)}>
        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field orientation="vertical" className="mb-6" data-invalid={fieldState.invalid}>
                <FieldLabel>Email</FieldLabel>
                <FieldContent>
                  <Input {...field} type="email" className="w-full" />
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
                <FieldLabel>Password</FieldLabel>
                <FieldContent>
                  <Input {...field} type="password" className="w-full" />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </FieldContent>
              </Field>
            )}
          />
        </FieldGroup>

        <Button type="submit" className="bg-cyan-950 text-white w-full mt-6">
          Login
        </Button>
      </form>
    </div>
  );
}