"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login success
    router.push("/");
  };

  return (
    <div className="flex items-center justify-center animate-up" style={{ minHeight: 'calc(100vh - var(--header-height) - 400px)', padding: '6rem 0' }}>
      <div className="card" style={{ width: '100%', maxWidth: '450px', padding: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 className="text-3xl" style={{ marginBottom: '0.8rem' }}>Welcome Back</h1>
          <p>Elevate your IELTS prep today.</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Email Address</label>
            <input
              type="email"
              placeholder="alex@example.com"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Password</label>
              <Link href="#" style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Forgot your password?</Link>
            </div>
            <input
              type="password"
              placeholder="••••••••"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', padding: '1rem' }}>
            Sign In to Academy
          </button>
        </form>

        <div style={{ marginTop: '2.5rem', textAlign: 'center', fontSize: '0.95rem' }}>
          <p>
            Don't have an account? <Link href="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>Join for Free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
