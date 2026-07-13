"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, Loader2 } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--codevs-dark)] bg-grid px-4">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial-glow opacity-40" />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <img
              src="/logo.png"
              alt="CODEVS"
              className="h-10 w-10 object-contain"
            />
            <span className="text-2xl font-bold tracking-wider">
              <span className="gradient-text">CODE</span>VS
            </span>
          </Link>
          <p className="text-sm text-[var(--codevs-text-muted)]">
            Sign in to the Admin Portal
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-card p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--codevs-text-secondary)]">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--codevs-text-muted)]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@codevs.dev"
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-[var(--codevs-dark-secondary)] border border-[var(--codevs-dark-border)] text-[var(--codevs-text-primary)] placeholder:text-[var(--codevs-text-muted)] focus:border-[var(--codevs-cyan)]/50 focus:ring-1 focus:ring-[var(--codevs-cyan)]/20 focus:outline-none transition-all duration-300 text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--codevs-text-secondary)]">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--codevs-text-muted)]"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 rounded-xl bg-[var(--codevs-dark-secondary)] border border-[var(--codevs-dark-border)] text-[var(--codevs-text-primary)] placeholder:text-[var(--codevs-text-muted)] focus:border-[var(--codevs-cyan)]/50 focus:ring-1 focus:ring-[var(--codevs-cyan)]/20 focus:outline-none transition-all duration-300 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--codevs-text-muted)] hover:text-[var(--codevs-text-secondary)] transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="px-4 py-3 rounded-xl bg-[var(--codevs-red)]/10 border border-[var(--codevs-red)]/20 text-sm text-[var(--codevs-red)]">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm bg-[var(--codevs-cyan)] text-[var(--codevs-dark)] glow-button hover:bg-[var(--codevs-cyan)]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>

        {/* Back link */}
        <p className="text-center mt-6 text-sm text-[var(--codevs-text-muted)]">
          <Link
            href="/"
            className="hover:text-[var(--codevs-cyan)] transition-colors duration-300"
          >
            ← Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}
