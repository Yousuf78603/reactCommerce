"use client";

import { Send } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="relative bg-[#07111f] px-4 pt-10">
      <div className="max-w-7xl mx-auto">

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-[36px] p-8 lg:p-12 shadow-2xl overflow-hidden relative">

          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">

            {/* Left Content */}
            <div>
              <p className="uppercase tracking-[0.3em] text-sm font-black text-white/80">
                Newsletter
              </p>

              <h2 className="text-4xl lg:text-5xl font-black mt-3 leading-tight text-white">
                Get Fresh Deals
                <span className="block">
                  In Your Inbox
                </span>
              </h2>

              <p className="mt-5 text-white/80 max-w-lg leading-8">
                Subscribe to receive updates about offers, fresh arrivals,
                discounts and grocery deals.
              </p>
            </div>

            {/* Right Form */}
            <div>

              <div
                className="
                  bg-white
                  rounded-[28px]
                  p-3
                  shadow-xl
                  flex
                  flex-col
                  sm:flex-row
                  gap-3
                "
              >

                <input
                  type="email"
                  placeholder="Enter your email address..."
                  className="
                    flex-1
                    h-14
                    px-5
                    rounded-2xl
                    outline-none
                    text-slate-700
                    min-w-0
                  "
                />

                <button
                  className="
                    h-14
                    px-7
                    rounded-2xl
                    bg-gradient-to-r
                    from-green-500
                    to-green-700
                    text-white
                    font-bold
                    flex
                    items-center
                    justify-center
                    gap-2
                    hover:scale-[1.02]
                    transition-all
                    whitespace-nowrap
                  "
                >
                  Subscribe
                  <Send size={18} />
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}