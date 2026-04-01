"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: ""
  });
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate registration success
    router.push("/courses");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex items-center justify-center animate-up" style={{ minHeight: 'calc(100vh - var(--header-height) - 400px)', padding: '6rem 0' }}>
      <div className="card" style={{ width: '100%', maxWidth: '500px', padding: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 className="text-3xl" style={{ marginBottom: '0.8rem' }}>Create Account</h1>
          <p>Join the next generation of IELTS candidates.</p>
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Full Name</label>
            <input
              name="name"
              type="text"
              placeholder="John Doe"
              className="input-field"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="alex@example.com"
              className="input-field"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Phone Number</label>
            <input
              name="phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              className="input-field"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Password</label>
            <input
              name="password"
              type="password"
              placeholder="Minimum 8 characters"
              className="input-field"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '1.5rem', padding: '1rem' }}>
            Get Full Access Now
          </button>
        </form>

        <div style={{ marginTop: '2.5rem', textAlign: 'center', fontSize: '0.95rem' }}>
          <p>
            Already have an account? <Link href="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Log In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
