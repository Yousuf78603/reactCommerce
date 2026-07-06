"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";

import SingleProductClient from "@/components/SingleProductClient";

export default function ProductClient() {
  const { slug } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${slug}`);
        setProduct(res.data.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <>
        
        <main className="min-h-screen flex items-center justify-center">
          <p>Loading...</p>
        </main>
        
      </>
    );
  }

  if (!product) {
    return (
      <>
        
        <main className="min-h-screen flex items-center justify-center">
          <h1 className="text-3xl font-black">Product not found</h1>
        </main>
        
      </>
    );
  }

  return (
    <>
      
      <SingleProductClient product={product} />
      
    </>
  );
}