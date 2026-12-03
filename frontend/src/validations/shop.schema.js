import { z } from "zod";

export const productSchema = z.object({
  name: z.string().trim().min(2, "Enter a product name"),
  price: z
    .string()
    .min(1, "Price is required")
    .refine((v) => Number.isFinite(Number(v)) && Number(v) >= 0, "Enter a valid price"),
  stock: z
    .string()
    .min(1, "Stock is required")
    .refine((v) => Number.isInteger(Number(v)) && Number(v) >= 0, "Stock must be a whole number"),
  weight: z.string().trim().min(1, "Weight is required, for example 500 g"),
  description: z.string().trim().min(10, "Write at least 10 characters"),
});

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .regex(/^[+]?[0-9\s-]{7,16}$/, "Enter a valid phone number"),
  address: z.string().trim().min(8, "Enter your full address"),
  city: z.string().trim().min(2, "Enter your city"),
});
