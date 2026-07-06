"use client";

import { useEffect, useState } from "react";



import {
  Store,
  Package,
  ShoppingCart,
  DollarSign,
  BarChart3,
} from "lucide-react";

export default function VendorDashboard() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");

    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  return (
    <>
      

      <main className="min-h-screen bg-[#f7fff8] py-10">
        <section className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-[2rem] border border-green-100 shadow-sm p-8">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-3xl bg-green-50 text-green-600 flex items-center justify-center">
                <Store size={40} />
              </div>

              <div>
                <h1 className="text-4xl font-black">
                  Vendor Dashboard
                </h1>

                <p className="text-slate-500 mt-2">
                  Welcome back, {user?.name}
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mt-8">
            <Card
              icon={<Package size={30} />}
              title="Products"
              value="45"
            />

            <Card
              icon={<ShoppingCart size={30} />}
              title="Orders"
              value="120"
            />

            <Card
              icon={<DollarSign size={30} />}
              title="Revenue"
              value="৳75K"
            />

            <Card
              icon={<BarChart3 size={30} />}
              title="Visitors"
              value="4.5K"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mt-8">
            <div className="bg-white rounded-[2rem] border border-green-100 shadow-sm p-8">
              <h2 className="text-2xl font-black mb-5">
                Recent Orders
              </h2>

              <div className="space-y-4">
                <OrderItem
                  order="ORD-2025001"
                  amount="৳1450"
                />

                <OrderItem
                  order="ORD-2025002"
                  amount="৳3200"
                />

                <OrderItem
                  order="ORD-2025003"
                  amount="৳780"
                />
              </div>
            </div>

            <div className="bg-white rounded-[2rem] border border-green-100 shadow-sm p-8">
              <h2 className="text-2xl font-black mb-5">
                Store Performance
              </h2>

              <div className="space-y-5">
                <Progress
                  label="Sales Target"
                  value={75}
                />

                <Progress
                  label="Customer Satisfaction"
                  value={92}
                />

                <Progress
                  label="Order Completion"
                  value={88}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      
    </>
  );
}

function Card({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="bg-white rounded-[2rem] border border-green-100 shadow-sm p-6">
      <div className="w-14 h-14 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center">
        {icon}
      </div>

      <h3 className="text-slate-500 font-bold mt-5">
        {title}
      </h3>

      <p className="text-4xl font-black mt-2">
        {value}
      </p>
    </div>
  );
}

function OrderItem({
  order,
  amount,
}: {
  order: string;
  amount: string;
}) {
  return (
    <div className="flex items-center justify-between bg-slate-50 rounded-2xl p-5">
      <div>
        <h3 className="font-black">{order}</h3>

        <p className="text-slate-500 text-sm">
          New Order
        </p>
      </div>

      <p className="font-black text-green-600">
        {amount}
      </p>
    </div>
  );
}

function Progress({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="font-black">{label}</span>

        <span className="text-green-600 font-black">
          {value}%
        </span>
      </div>

      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-green-600 rounded-full"
          style={{
            width: `${value}%`,
          }}
        />
      </div>
    </div>
  );
}