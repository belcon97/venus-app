# Pendientes - Venus Station

Deuda tecnica y mejoras conocidas, ordenadas por cuando hay que resolverlas.

## Antes de produccion (BLOQUEANTES)

- [ ] **Confirmacion de email**: reactivar "Confirm email" en Supabase y armar la ruta de callback que recibe al usuario tras confirmar.
- [ ] **Leaked Password Protection**: activar en Supabase Auth (rechaza contraseñas filtradas en brechas conocidas).
- [ ] **Variables de entorno de produccion**: cargar credenciales de venus-prod en la plataforma de deploy.

## Registro (mejoras pendientes)

- [ ] **Usuario huerfano (transaccionalidad)**: si `supabase.auth.signUp` tiene exito pero la transaccion de Prisma falla, queda una identidad en Supabase Auth sin perfil en la tabla User. Falta limpieza compensatoria (borrar el usuario de Auth si Prisma falla).
- [ ] **Feedback de exito**: tras registro exitoso, redirigir al usuario (a /login o /dashboard) en vez de dejarlo en el formulario.

## Seguridad (recordatorios)

- [x] **Proteccion de rutas con proxy**: rebotar a usuarios sin sesion que intenten entrar a rutas protegidas.
- [x] **Verificacion de rol en login**: rebotar a MEMBER/VIEWER que intenten entrar a Venus Station.
- [ ] **Validacion de permisos por accion**: cada nueva accion sensible (crear piso, reservar, borrar) debe verificar el rol en su Server Action.

## Optimizacion

- [ ] **getUser() en cada request**: el proxy llama a Supabase en cada navegacion para verificar la sesion. Evaluar optimizacion a escala.

## Arquitectura

- [ ] Extraer acceso a datos a repositories cuando el patron se repita en varias features.
- [ ] Separar logica de negocio a services.

## Ideas / futuro

- [ ] Registro en dos pasos (cuenta + empresa)
