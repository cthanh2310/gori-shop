"use client";

// BASELINE (intentionally unoptimized):
// - Client Component fetching in useEffect: product name/description are NOT in the HTML
// - no generateMetadata: every product shares the default <title>, no Open Graph, no canonical
// - hero image is a plain <img> without dimensions (layout shift, no preload)
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button, Container, Typography } from "@mui/material";
import type { Product } from "@/data/products";

export default function ProductClient() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetch(`/api/products?slug=${slug}`)
      .then((res) => res.json())
      .then(setProduct);
  }, [slug]);

  if (!product) return <Container sx={{ py: 4 }}>Loading…</Container>;

  return (
    <Container sx={{ py: 4 }}>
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
