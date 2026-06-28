import { logout } from "./actions";

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col justify-center items-center">
      <h1 className="text-2xl">Dashboard Page</h1>

      <form action={logout}>
        <button type="submit">Cerrar sesión</button>
      </form>
    </div>
  );
}
