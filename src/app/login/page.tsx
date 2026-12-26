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

  return (
    <section className="min-h-[calc(100vh-80px)] grid grid-cols-1 lg:grid-cols-12 bg-ivory">
      {/* Left Editorial Photography Column */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-emerald-deep text-ivory overflow-hidden flex-col justify-between p-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/hero-tower.jpg)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, rgba(2,62,37,0.88) 0%, rgba(2,62,37,0.72) 55%, rgba(2,62,37,0.92) 100%)",
          }}
        />
        <div className="relative z-10 flex flex-col gap-4 max-w-md my-auto">
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-champagne">
            Salas Real Estate &amp; Design
          </span>
          <h2 className="font-serif font-medium text-4xl xl:text-[44px] leading-[1.1] tracking-[-0.02em] text-ivory">
            {locale === "es"
              ? "Tu portafolio y asesoría en un solo lugar."
              : "Your portfolio and advisory in one place."}
          </h2>
          <p className="text-sm text-cream/85 leading-relaxed">
            {locale === "es"
              ? "Guarda propiedades favoritas, da seguimiento a tus visitas y gestiona tus consultas con total discreción."
              : "Save favorite listings, track your scheduled visits, and manage your inquiries with complete discretion."}
          </p>
        </div>
        <p className="relative z-10 text-xs text-cream/70 tracking-[0.04em]">
          {locale === "es"
            ? "Ciudad de Panamá · Bienes Raíces & Interiorismo"
            : "Panama City · Real Estate & Interior Design"}
        </p>
      </div>

      {/* Right Auth Form Column */}
      <div className="lg:col-span-6 flex items-center justify-center px-5 md:px-12 py-16 md:py-24">
        <div className="w-full max-w-md flex flex-col gap-7">
          <div className="flex flex-col gap-2.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
              {mode === "login"
                ? locale === "es"
                  ? "Acceso"
                  : "Access"
                : locale === "es"
                ? "Registro"
                : "Sign up"}
            </span>
            <h1 className="font-serif font-medium text-3xl md:text-4xl text-emerald-deep tracking-[-0.02em]">
              {mode === "login"
                ? locale === "es"
                  ? "Iniciar sesión"
                  : "Sign in"
                : locale === "es"
                ? "Crear cuenta"
                : "Create account"}
            </h1>
            <p className="text-sm text-stone-muted leading-relaxed">
              {locale === "es"
                ? "Guarda tus propiedades favoritas, revisa tu historial o accede al panel de administración."
                : "Save favorite properties, review your browsing history, or access the admin panel."}
            </p>
          </div>

          {errorMsg && (
            <div className="bg-red-50 border border-red-200 text-red-800 text-xs p-3.5 rounded-[2px]">
              {errorMsg}
            </div>
          )}
          {infoMsg && (
            <div className="bg-cream border border-champagne text-emerald-deep text-xs p-3.5 rounded-[2px]">
              {infoMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {mode === "register" && (
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-emerald-deep">
                  {locale === "es" ? "Nombre completo" : "Full name"}
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                  className="bg-ivory border border-warm-border px-4 py-3 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
                />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-emerald-deep">
                {locale === "es" ? "Correo electrónico" : "Email"}
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@ejemplo.com"
                className="bg-ivory border border-warm-border px-4 py-3 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
              />
            </div>

            <div className="flex flex-col gap-1.5">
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
                className="bg-ivory border border-warm-border px-4 py-3 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-1 bg-emerald-deep hover:bg-emerald-brand disabled:opacity-60 text-ivory text-sm font-semibold py-3.5 rounded-[2px] cursor-pointer transition-colors"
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
            className="text-xs font-medium text-emerald-brand hover:text-emerald-deep hover:underline cursor-pointer self-start"
          >
            {mode === "login"
              ? locale === "es"
                ? "¿No tienes cuenta? Regístrate aquí"
                : "Don't have an account? Register"
              : locale === "es"
              ? "¿Ya tienes cuenta? Inicia sesión"
              : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    </section>
  );
}
