import z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .nonempty("this field can't be empty")
      .min(2, "min length is 2 characters")
      .max(15, "max characters is 15"),

    email: z
      .string()
      .nonempty("this field can't be empty")
      .email("invalid email format"),

    password: z
      .string()
      .nonempty("this field can't be empty")
      .min(6, "at least 6 characters"),

    rePassword: z
      .string()
      .nonempty("this field can't be empty"),

    phone: z
      .string()
      .regex(/^01[0125][0-9]{8}$/, "must be egyptian number"),
  })
  .refine(
    (obj) => obj.password === obj.rePassword,
    {
      message: "password and rePassword not matched",
      path: ["rePassword"],
    }
  );

export  type registerSchemaType = z.infer<typeof registerSchema>