# Pendientes - Venus Station

Deuda tecnica y mejoras conocidas, ordenadas por cuando hay que resolverlas.

## Antes de produccion (BLOQUEANTES)

- [ ] **Confirmacion de email**: reactivar "Confirm email" en Supabase
      Armar la ruta de callback que recibe al usuario tras confirmar.
- [ ] **Leaked Password Protection**: activar en Supabase Auth
      (rechaza contraseñas filtradas en brechas conocidas).
- [ ] **Variables de entorno de produccion**: cargar credenciales de
      venus-prod en la plataforma de deploy.

## Registro (mejoras pendientes)

- [ ] **Usuario huarfano (transaccionalidad)**: si `supabase.auth.signUp`
      tiene exito pero la transaccion de Prisma falla, queda una identidad
      en Supabase Auth sin perfil en la tabla User. Falta limpieza
      compensatoria (borrar el usuario de Auth si Prisma falla).
- [ ] **Feedback de exito**: tras registro exitoso, redirigir al usuario
      (a /login o /dashboard) en vez de dejarlo en el formulario.

## Seguridad (recordatorios)

- [ ] **Validacion de permisos en el servidor**: toda accion sensible
      (reservar, crear piso, borrar) debe verificar el rol en la Server
- [ ] **Middleware de roles**: proteger rutas de Station y rebotar a
      usuarios MEMBER/VIEWER que intenten entrar.

## Ideas / futuro

- [ ] Registro en dos pasos (cuenta + empresa)
