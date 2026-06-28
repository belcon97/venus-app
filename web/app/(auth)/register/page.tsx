"use client";

import Link from "next/link";
import { useState } from "react";
import { registerUser } from "./actions";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");

    const result = await registerUser({
      name,
      email,
      company,
      password,
      confirmPassword,
    });

    if (result.error) {
      setError(result.error);
    }
  };

  return (
    <div>
      <h1>Crear cuenta</h1>
      <label htmlFor="name">Nombre: </label>
      <input
        type="text"
        id="name"
        placeholder="nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <label htmlFor="email">Email: </label>
      <input
        type="email"
        id="email"
        placeholder="example@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <label htmlFor="company">Compañia / Organizacion: </label>
      <input
        type="text"
        id="company"
        placeholder="venus"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />
      <label htmlFor="password">Contraseña: </label>
      <input
        type="password"
        id="password"
        placeholder="abcd1234"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <label htmlFor="confirm-password">Confirmar contraseña: </label>
      <input
        type="password"
        id="confirm-password"
        placeholder="abcd1234"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <button onClick={handleSubmit}>Registrarse</button>

      {error && <p className="text-red-500"> {error}</p>}
      <p>
        {" "}
        Ya tienes cuenta? <Link href="/login">Inicia sesion</Link>
      </p>
    </div>
  );
}
