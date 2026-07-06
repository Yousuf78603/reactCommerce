"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { getGuestToken } from "@/lib/guestToken";
import {
  Leaf,
  Search,
  ShoppingCart,
  User2,
  Heart,
  Home,
  Grid3X3,
  Store,
  Percent,
  Phone,
} from "lucide-react";

export default function Navbar() {
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const [user, setUser] = useState<any>(null);
  const [settings, setSettings] = useState<any>({});


  const fetchCart = async () => {
    try {
      const res = await api.get("/cart", {
        params: {
          guest_token: getGuestToken(),
        },
      });

      setCartCount(res.data.count || 0);
      setCartTotal(res.data.subtotal || 0);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchSettings = async () => {
    try {
      const res = await api.get("/settings");

      const settingsArray = res.data.data || [];

      const settingsObject = settingsArray.reduce((acc: any, item: any) => {
        acc[item.key] = item.value;
        return acc;
      }, {});

      setSettings(settingsObject);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCart();
    fetchSettings();

    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    window.addEventListener("cart-updated", fetchCart);

    return () => {
      window.removeEventListener("cart-updated", fetchCart);
    };
  }, []);

  const accountHref = user
    ? user.role === "vendor"
      ? "/vendor/dashboard"
      : "/account"
    : "/login";

  const wishlistHref = user
    ? "/account/wishlist"
    : "/login";

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-5 flex items-center gap-2 sm:gap-6">
        <Link href="/" className="flex items-center gap-3 shrink-0 min-w-0">
          {settings.site_logo ? (
            <img
              src={settings.site_logo}
              alt={settings.site_name}
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain rounded-xl"
            />
          ) : (
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-white flex items-center justify-center">
              <Leaf size={22} fill="white" />
            </div>
          )}

          <h1 className="hidden sm:block text-xl sm:text-2xl font-black tracking-tight leading-none whitespace-nowrap">
            {settings.site_name || "React Commerce"}
          </h1>
        </Link>

        <div className="flex flex-1 justify-center">
          <div className="relative w-full max-w-xl">
            <Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-slate-100 border border-slate-200 rounded-2xl py-4 pl-14 pr-5 outline-none focus:bg-white focus:ring-4 focus:ring-green-100 focus:border-green-300 transition"
            />
          </div>
        </div>

        <div className="ml-auto hidden md:flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href={wishlistHref}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-slate-100 hover:bg-green-50 text-slate-700 hover:text-green-600 transition flex items-center justify-center"
          >
            <Heart size={20} />
          </Link>

          <Link
            href={accountHref}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-slate-100 hover:bg-green-50 text-slate-700 hover:text-green-600 transition flex items-center justify-center"
          >
            <User2 size={20} />
          </Link>

          <Link
            href="/cart"
            className="relative flex items-center gap-1 sm:gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 sm:px-5 h-10 sm:h-12 rounded-2xl font-bold shadow-lg shadow-green-200 hover:scale-[1.02] transition shrink-0"
          >
            <ShoppingCart size={20} />

            <span className="hidden sm:inline">৳{cartTotal}</span>

            <span className="absolute -top-1.5 -right-1.5 sm:-top-2 sm:-right-2 min-w-5 h-5 px-1 rounded-full bg-orange-500 text-[11px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>

      

    
    </header>
  );
}