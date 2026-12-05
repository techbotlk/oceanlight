import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/data";
import ProductDetailClient from "./ProductDetailClient";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

interface Props {
  params: { slug: string } | Promise<{ slug: string }>;
}

async function fetchProductBySlug(slug: string) {
  return getProductBySlug(slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const resolvedParams = await Promise.resolve(params);
    const slug = resolvedParams?.slug;
    if (!slug) return { title: "Product Not Found" };

    const product = await fetchProductBySlug(slug);
    if (!product) return { title: "Product Not Found" };

    const title = `${product.name} | Ocean Lighting Solutions Negombo`;
    const description = product.shortDescription || product.description || `Buy ${product.name} at Ocean Lighting Solutions, Negombo, Sri Lanka. High quality LED lighting and premium bathware.`;
    const image = product.images && product.images.length > 0 ? product.images[0] : "https://www.oceanlighting.lk/og-image.jpg";

    return {
      title,
      description,
      keywords: [
        product.name,
        `${product.category} Sri Lanka`,
        `${product.name} Negombo`,
        "LED lighting Negombo",
        "Ocean Lighting Solutions",
      ],
      alternates: { canonical: `https://www.oceanlighting.lk/products/${product.slug}` },
      openGraph: {
        title,
        description,
        url: `https://www.oceanlighting.lk/products/${product.slug}`,
        siteName: "Ocean Lighting Solutions",
        images: [{ url: image, alt: product.name }],
        type: "article",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [image],
      },
    };
  } catch {
    return { title: "Product Not Found" };
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const resolvedParams = await Promise.resolve(params);
  const slug = resolvedParams?.slug;
  if (!slug) notFound();

  const product = await fetchProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  const productJsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: product.images || [],
    description: product.description || product.shortDescription,
    sku: product.modelNumber || product.id,
    brand: {
      "@type": "Brand",
      name: "Ocean Lighting",
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "LKR",
      price: "Inquire for price",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Ocean Lighting Solutions",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient product={product} related={related} />
    </>
  );
}
