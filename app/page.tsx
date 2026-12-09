"use client";

// Still a Client Component fetching in useEffect and still using plain <img>:
// those are fixed in later lessons. Bài 5 only makes the JS lighter:
// - the chart is code-split with next/dynamic (separate chunk, loaded after)
// - lodash and moment are replaced with plain JS and the built-in Intl API
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Box, Card, CardContent, Chip, Container, Skeleton, Typography } from "@mui/material";
import Link from "next/link";
import type { Product } from "@/data/products";
import type { CategoryAverage } from "@/components/CategoryChart";

const CategoryChart = dynamic(() => import("@/components/CategoryChart"), {
  // Same height as the chart box, so nothing jumps when the chart arrives (CLS).
  loading: () => <Skeleton variant="rounded" height="100%" />,
});

// Replaces `_.groupBy` + `_.meanBy`.
function averagePriceByCategory(products: Product[]): CategoryAverage[] {
  const groups = new Map<string, { total: number; count: number }>();
  for (const p of products) {
    const group = groups.get(p.category) ?? { total: 0, count: 0 };
    group.total += p.price;
    group.count += 1;
    groups.set(p.category, group);
  }
  return [...groups].map(([category, { total, count }]) => ({
    category,
    avgPrice: Math.round(total / count),
  }));
}

// Replaces `moment(date).fromNow()` with the browser's built-in Intl API (0 KB).
const relativeTime = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const units: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 24 * 3600],
  ["month", 30 * 24 * 3600],
  ["day", 24 * 3600],
  ["hour", 3600],
  ["minute", 60],
];
function fromNow(iso: string): string {
  const seconds = (new Date(iso).getTime() - Date.now()) / 1000;
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return relativeTime.format(Math.round(seconds / size), unit);
  }
  return relativeTime.format(Math.round(seconds), "second");
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  const byCategory = averagePriceByCategory(products);

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Gori Shop
      </Typography>

      <Box sx={{ height: 260, mb: 4 }}>
        <CategoryChart data={byCategory} />
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 2 }}>
        {products.map((p) => (
          <Card key={p.id}>
            <Link href={`/products/${p.slug}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.imageUrl} alt={p.name} style={{ width: "100%" }} />
            </Link>
            <CardContent>
              <Typography variant="h6">{p.name}</Typography>
              <Chip label={p.category} size="small" sx={{ mr: 1 }} />
              <Typography variant="body2" component="span">
                ${p.price}/month · added {fromNow(p.createdAt)}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
}
