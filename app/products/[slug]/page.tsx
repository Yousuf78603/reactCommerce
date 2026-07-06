// export async function generateStaticParams() {
//   const res = await fetch(
//     `${process.env.NEXT_PUBLIC_API_URL}/products`
//   );
//   const data = await res.json();

//   return data.data.map((item: any) => ({
//     slug: item.slug,
//   }));
// }

// import ProductClient from "./ProductClient";

// export default function Page() {
//   return <ProductClient />;
// }

import ProductClient from "./ProductClient";

export default function Page() {
  return <ProductClient />;
}