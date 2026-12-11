"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { useLanguage } from "@/context/LanguageContext";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const { login } = useStore();
  const { locale } = useLanguage();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
    setLoading(true);

    try {
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: name.trim() || email.split("@")[0] } },
        });
        if (error) {
          setErrorMsg(error.message);
          return;
        }
        if (data.user && !data.session) {
          setInfoMsg(
            locale === "es"
              ? "Cuenta creada. Revisa tu correo para confirmar tu cuenta y luego inicia sesión."
              : "Account created. Check your email to confirm and then sign in."
          );
          setMode("login");
          return;
        }
        if (data.user) {
          login({
            id: data.user.id,
            name: name.trim() || email.split("@")[0],
            email: data.user.email || email.trim(),
            role: "client",
          });
          router.push("/perfil");
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) {
          setErrorMsg(
            locale === "es"
              ? "Correo o contraseña incorrectos. Si es tu primera vez, regístrate abajo."
              : "Invalid email or password."
          );
          return;
        }
        const userId = data.user.id;
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name, role")
          .eq("id", userId)
          .single();

        const role = profile?.role === "admin" ? "admin" : "client";
        login({
          id: userId,
          name: profile?.full_name || data.user.email?.split("@")[0] || "Usuario",
          email: data.user.email || email.trim(),
          role,
        });
        router.push(role === "admin" ? "/admin" : "/perfil");
      }
    } finally {
      setLoading(false);
    }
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

        {errorMsg && (
          <div className="bg-red-50 border border-red-200 text-red-800 text-xs p-3 rounded-[2px]">
            {errorMsg}
          </div>
        )}
        {infoMsg && (
          <div className="bg-cream border border-champagne text-emerald-deep text-xs p-3 rounded-[2px]">
            {infoMsg}
          </div>
        )}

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
              minLength={6}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-1 bg-emerald-brand hover:bg-emerald-deep disabled:opacity-60 text-white text-sm font-semibold py-3 rounded-[2px] cursor-pointer transition-colors"
          >
            {loading
              ? locale === "es"
                ? "Verificando..."
                : "Signing in..."
              : mode === "login"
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
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setErrorMsg("");
          }}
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
