import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  if (!API_URL) {
    return {
      name: "Gain Super",
      short_name: "GainSuper",
      start_url: "/",
      scope: "/",
      display: "standalone",
      theme_color: "#22c55e",
      background_color: "#ffffff",
      icons: [],
    };
  }

  try {
    const res = await fetch(`${API_URL}/pwa-manifest`);

    const data = await res.json();

    return {
      name: data.name || "Gain Super",
      short_name: data.short_name || "GainSuper",
      start_url: data.start_url || "/",
      scope: data.scope || "/",
      display: data.display || "standalone",
      theme_color: data.theme_color || "#22c55e",
      background_color: data.background_color || "#ffffff",
      icons: data.icons || [],
    };
  } catch {
    return {
      name: "Gain Super",
      short_name: "GainSuper",
      start_url: "/",
      scope: "/",
      display: "standalone",
      theme_color: "#22c55e",
      background_color: "#ffffff",
      icons: [],
    };
  }
}