import { z } from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "El nombre debe tener al menos 2 caracteres"),
    email: z.email("Email invalido"),
    company: z
      .string()
      .trim()
      .min(1, "El nombre de la compañia debe tener al menos 1 caracteres"),
    password: z
      .string()
      .trim()
      .min(8, "La contraseña debe tener minimo 8 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.email("Email invalido"),
  password: z.string().trim().min(1, "La contraseña requerida"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
