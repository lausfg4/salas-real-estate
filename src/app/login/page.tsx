"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { useLanguage } from "@/context/LanguageContext";

export default function LoginPage() {
  const { login } = useStore();
  const { locale } = useLanguage();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const isAdmin = email.toLowerCase().includes("nilka") || email.toLowerCase().includes("admin");
    login({
      name: name.trim() || (isAdmin ? "Nilka Salas" : email.split("@")[0]),
      email: email.trim(),
      role: isAdmin ? "admin" : "client",
    });
    router.push(isAdmin ? "/admin" : "/perfil");
  }

  function demoLogin(role: "client" | "admin") {
    if (role === "admin") {
      login({ name: "Nilka Salas", email: "nilka@salasrealty.com", role: "admin" });
      router.push("/admin");
    } else {
      login({ name: "Laura Saucedo", email: "cliente@ejemplo.com", role: "client" });
      router.push("/perfil");
    }
  }

  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-16 md:py-24">
      <div className="max-w-md mx-auto bg-white border border-warm-border p-8 md:p-10 flex flex-col gap-6 rounded-[2px]">
        <div className="flex flex-col gap-2">
          <h1 className="font-serif font-bold text-3xl text-emerald-deep">
            {mode === "login"
              ? locale === "es"
                ? "Iniciar sesión"
                : "Sign in"
              : locale === "es"
              ? "Crear cuenta"
              : "Create account"}
          </h1>
          <p className="text-sm text-stone-muted">
            {locale === "es"
              ? "Guarda tus propiedades favoritas, revisa tu historial o accede al panel de administración."
              : "Save favorite properties, review your browsing history, or access the admin panel."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {mode === "register" && (
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-emerald-deep">
                {locale === "es" ? "Nombre completo" : "Full name"}
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
              />
            </div>
          )}

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-emerald-deep">
              {locale === "es" ? "Correo electrónico" : "Email"}
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@ejemplo.com"
              className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-emerald-deep">
              {locale === "es" ? "Contraseña" : "Password"}
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
            />
          </div>

          <button
            type="submit"
            className="mt-1 bg-emerald-brand hover:bg-emerald-deep text-white text-sm font-semibold py-3 rounded-[2px] cursor-pointer transition-colors"
          >
            {mode === "login"
              ? locale === "es"
                ? "Entrar"
                : "Sign in"
              : locale === "es"
              ? "Crear cuenta"
              : "Sign up"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => setMode(mode === "login" ? "register" : "login")}
          className="text-xs font-medium text-emerald-brand hover:underline cursor-pointer"
        >
          {mode === "login"
            ? locale === "es"
              ? "¿No tienes cuenta? Regístrate aquí"
              : "Don't have an account? Register"
            : locale === "es"
            ? "¿Ya tienes cuenta? Inicia sesión"
            : "Already have an account? Sign in"}
        </button>

        {/* Quick Demo Access */}
        <div className="pt-5 border-t border-warm-border flex flex-col gap-2.5">
          <p className="text-xs font-medium text-stone-muted">
            {locale === "es" ? "Acceso rápido de prueba:" : "Quick demo access:"}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => demoLogin("client")}
              className="border border-warm-border hover:border-emerald-brand bg-ivory text-charcoal text-xs font-semibold py-2.5 px-3 rounded-[2px] cursor-pointer transition-colors"
            >
              {locale === "es" ? "Entrar como Cliente" : "Demo Client"}
            </button>
            <button
              type="button"
              onClick={() => demoLogin("admin")}
              className="bg-champagne/25 border border-champagne hover:bg-champagne text-emerald-deep text-xs font-semibold py-2.5 px-3 rounded-[2px] cursor-pointer transition-colors"
            >
              {locale === "es" ? "Admin (Nilka Salas)" : "Admin (Nilka Salas)"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
