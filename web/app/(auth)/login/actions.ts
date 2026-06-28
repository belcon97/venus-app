"use server";

import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";
import { redirect } from "next/navigation";

export async function loginUser(data: LoginInput) {
  // Validar con Zod
  const result = loginSchema.safeParse(data);
  if (!result.success) {
    return { error: "Datos invalidos" };
  }

  const { email, password } = result.data;

  // Verificar credenciales y abrir sesion
  try {
    const supabase = await createClient();
    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (authError) {
      return { error: authError.message };
    }

    // Buscar el user por authId
    const user = await prisma.user.findUnique({
      where: { authId: authData.user!.id },
    });
    if (!user) {
      return { error: "Usuario no encontrado" };
    }

    // Verificar que el role sea para Venus Station
    const rolesStation = ["SUPER_ADMIN", "ADMIN"];
    if (!rolesStation.includes(user.role)) {
      return { error: "Esta cuenta no tiene acceso a Venus Station" };
    }
  } catch {
    return { error: "Algo salio mal, intentar nuevamente" };
  }

  redirect("/dashboard");
}
