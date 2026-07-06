"use client";

import Link from "next/link";
import { Tag, ShoppingBag, Zap } from "lucide-react";

export default function OfferSection() {
  const offers = [
    {
      title: "Fresh Vegetables Discount",
      desc: "Get up to 30% off on daily fresh vegetables",
      badge: "SAVE 30%",
      color: "from-green-500 to-green-700",
    },
    {
      title: "Buy 1 Get 1 Offer",
      desc: "On selected grocery items and essentials",
      badge: "BOGO",
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Flash Sale Today",
      desc: "Limited time deals on popular products",
      badge: "HOT DEAL",
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section className="py-12 lg:py-16 bg-[#f7fff8]">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <div className="text-center mb-10">
          <p className="text-green-600 font-black uppercase tracking-[0.25em] text-xs">
            Special Offers
          </p>

          <h2 className="text-3xl md:text-4xl font-black mt-2">
            Hot <span className="text-green-600">Deals</span> For You
          </h2>

          <div className="mx-auto mt-4 h-1 w-20 bg-gradient-to-r from-green-400 to-green-700 rounded-full" />
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-6">

          {offers.map((offer, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all overflow-hidden p-6"
            >
              {/* TOP BADGE */}
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs font-black bg-gradient-to-r ${offer.color}`}
              >
                <Tag size={14} />
                {offer.badge}
              </div>

              {/* ICON */}
              <div className="mt-6 w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-green-600">
                <ShoppingBag size={26} />
              </div>

              {/* CONTENT */}
              <h3 className="mt-5 text-xl font-black text-slate-800 group-hover:text-green-600 transition">
                {offer.title}
              </h3>

              <p className="mt-2 text-sm text-slate-500 leading-6">
                {offer.desc}
              </p>

              {/* FOOTER */}
              <div className="mt-6 flex items-center justify-between">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-green-600 font-bold hover:gap-3 transition"
                >
                  Shop Now <Zap size={16} />
                </Link>

                <span className="text-xs text-slate-400 font-semibold">
                  Limited Time
                </span>
              </div>

              {/* GLOW EFFECT */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-green-50/40 to-transparent pointer-events-none" />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}