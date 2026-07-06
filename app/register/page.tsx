"use client";

import { useState } from "react";
import Link from "next/link";
import api from "@/lib/api";

import toast from "react-hot-toast";
import {
  User,
  Mail,
  Phone,
  Lock,
  UserPlus,
} from "lucide-react";

export default function RegisterPage() {
  

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",

  });

  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.password ||
      !form.password_confirmation
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    if (form.password !== form.password_confirmation) {
      toast.error("Password confirmation does not match");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/register", {
        ...form,
        role: "customer",
      });

      if (res.data.token) {
        localStorage.setItem("auth_token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }

      toast.success("Registration successful");

      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
    } catch (error: any) {
      console.log(error.response?.data);

      if (error.response?.status === 422) {
        const errors = error.response.data.errors;

        Object.values(errors)
          .flat()
          .forEach((msg: any) => toast.error(String(msg)));
      } else {
        toast.error("Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      

      <main className="min-h-screen bg-[#f7fff8] px-4 py-16">
        <div className="max-w-3xl mx-auto bg-white rounded-[2rem] border border-green-100 shadow-xl p-7">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
              <UserPlus size={30} />
            </div>

            <h1 className="text-3xl md:text-4xl font-black mt-5 text-slate-900">
              Create Account
            </h1>

            <p className="text-slate-500 mt-2">
              Create your customer account
            </p>
          </div>



          <div className="grid md:grid-cols-2 gap-4">
            <Input
              icon={<User size={18} />}
              type="text"
              placeholder="Full Name *"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
            />

            <Input
              icon={<Phone size={18} />}
              type="text"
              placeholder="Phone Number *"
              value={form.phone}
              onChange={(v) => setForm({ ...form, phone: v })}
            />

            <Input
              icon={<Mail size={18} />}
              type="email"
              placeholder="Email Address *"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
            />

            <Input
              icon={<Lock size={18} />}
              type="password"
              placeholder="Password *"
              value={form.password}
              onChange={(v) => setForm({ ...form, password: v })}
            />

            <Input
              icon={<Lock size={18} />}
              type="password"
              placeholder="Confirm Password *"
              value={form.password_confirmation}
              onChange={(v) =>
                setForm({ ...form, password_confirmation: v })
              }
            />
          </div>

         

          <button
            onClick={handleRegister}
            disabled={loading}
            className="cursor-pointer mt-8 w-full bg-green-600 hover:bg-green-700 disabled:bg-slate-300 text-white py-4 rounded-2xl font-black transition"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>

          <div className="text-center mt-6">
            <p className="text-slate-500 text-sm">
              Already have an account?
            </p>

            <Link
              href="/login"
              className="cursor-pointer inline-flex mt-3 text-green-600 font-black"
            >
              Login Now
            </Link>
          </div>
        </div>
      </main>

      
    </>
  );
}

function Input({
  icon,
  type,
  placeholder,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
        {icon}
      </div>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-slate-100 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-green-500"
      />
    </div>
  );
}