import { z } from "zod";

// the form lists each rule under the field
const MISSING = "Add what is missing below";

// strong password rules for signup / reset
export const passwordSchema = z
  .string()
  .min(8, MISSING)
  .regex(/[A-Z]/, MISSING)
  .regex(/[a-z]/, MISSING)
  .regex(/\d/, MISSING)
  .regex(/[^A-Za-z0-9]/, MISSING);

export const loginSchema = z.object({
  email: z.email("Enter an email like you@company.com"),
  password: z.string().min(1, "Enter your password"),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const signupSchema = z.object({
  name: z.string().min(1, "Enter your name"),
  company: z.string().min(1, "Enter your company"),
  country: z.string().min(1, "Choose a country"),
  email: z.email("Enter an email like you@company.com"),
  password: passwordSchema,
  agree: z.boolean().refine((v) => v === true, { message: "Agree to the terms to continue" }),
});

export type SignupValues = z.infer<typeof signupSchema>;

export const forgotSchema = z.object({
  email: z.email("Enter an email like you@company.com"),
});

export type ForgotValues = z.infer<typeof forgotSchema>;

export const resetSchema = z
  .object({
    password: passwordSchema,
    confirm: z.string().min(1, "Type the password again"),
  })
  .refine((data) => data.password === data.confirm, {
    message: "This does not match the password above",
    path: ["confirm"],
  });

export type ResetValues = z.infer<typeof resetSchema>;
