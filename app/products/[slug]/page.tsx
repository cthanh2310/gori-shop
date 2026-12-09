import { notFound } from "next/navigation";
import { Button, Container, Typography } from "@mui/material";
import { getProductBySlug, products } from "@/data/products";

// SSG: build every product page ahead of time ("làm sẵn cả mẻ").
// `next build` calls this once and prerenders one HTML file per slug.
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

// Server Component: the data is read on the server, so the product name,
// price and description are already in the HTML (no useEffect, no /api call).
export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <Container sx={{ py: 4 }}>
      {/* Still a plain <img> on purpose: image optimization is Bài 7. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.imageUrl} alt={product.name} style={{ width: "100%" }} />
      <Typography variant="h3" component="h1" sx={{ mt: 2 }}>
        {product.name}
      </Typography>
      <Typography variant="h5" color="primary" gutterBottom>
        ${product.price}/month
      </Typography>
      <Typography variant="body1" component="p" sx={{ mb: 2 }}>
        {product.description}
      </Typography>
      <Button variant="contained">Get a quote</Button>
    </Container>
  );
}
