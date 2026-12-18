import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WholesaleProductDetail } from "@/components/sections/WholesaleProductDetail";
import { getWholesaleProduct, WHOLESALE_PRODUCTS } from "@/lib/products";

export function generateStaticParams() {
  return WHOLESALE_PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getWholesaleProduct(id);
  if (!product) {
    return { title: "Product Not Found — Shah & Son LLC" };
  }
  return {
    title: `${product.skuName} — Shah & Son LLC Amazon Wholesale`,
    description: product.description,
  };
}

async function ProductContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getWholesaleProduct(id);

  if (!product) {
    notFound();
  }

  return <WholesaleProductDetail product={product} />;
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-[1260px] px-4 py-14 sm:px-6 lg:px-10">
              <div className="h-[520px] w-full animate-pulse rounded-[32px] bg-surface-muted" />
            </div>
          }
        >
          <ProductContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
