"use server";

import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";

export async function registerUser(data: RegisterInput) {
  // Validar con Zod
  const result = registerSchema.safeParse(data);
  if (!result.success) {
    return { error: "Datos invalidos" };
  }

  const { name, email, company, password } = result.data;

  // Crear ID en Supabase
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) {
    return { error: authError.message };
  }

  // Crear Company y su SUPER_ADMIN
  try {
    await prisma.$transaction(async (tx) => {
      const newCompany = await tx.company.create({
        data: {
          name: company,
        },
      });

      await tx.user.create({
        data: {
          authId: authData.user!.id,
          email,
          name,
          role: "SUPER_ADMIN",
          company_id: newCompany.id,
        },
      });
    });
  } catch {
    return { error: "no se pudo crear el perfil" };
  }

  return { success: true };
}
