"use client";

import Link from "next/link";
import { useState } from "react";
import { loginUser } from "./actions";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");

    const result = await loginUser({
      email,
      password,
    });

    if (result.error) {
      setError(result.error);
    }
  };

  return (
    <div>
      <h1>Iniciar sesion</h1>
      <label htmlFor="email">Email: </label>
      <input
        type="email"
        id="email"
        placeholder="example@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <label htmlFor="password">Contraseña: </label>
      <input
        type="password"
        id="password"
        placeholder="abcd1234"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleSubmit}>Iniciar sesion</button>

      {error && <p className="text-red-500"> {error}</p>}

      <p>
        {" "}
        No tienes usuario? <Link href="/register"> Registrate</Link>{" "}
      </p>
    </div>
  );
}
