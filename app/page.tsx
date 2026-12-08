"use client";

// BASELINE (intentionally unoptimized):
// - whole page is a Client Component, data fetched in useEffect (empty HTML for bots)
// - full lodash + moment imported, chart library loaded up front
// - plain <img> with 2400px images, no width/height (layout shift)
import { useEffect, useState } from "react";
import _ from "lodash";
import moment from "moment";
import { Box, Card, CardContent, Chip, Container, Typography } from "@mui/material";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Link from "next/link";
import type { Product } from "@/data/products";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  const byCategory = _.map(_.groupBy(products, "category"), (items, category) => ({
    category,
    avgPrice: Math.round(_.meanBy(items, "price")),
  }));

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Gori Shop
      </Typography>

      <Box sx={{ height: 260, mb: 4 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={byCategory}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="avgPrice" fill="#1976d2" />
          </BarChart>
        </ResponsiveContainer>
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
                ${p.price}/month · added {moment(p.createdAt).fromNow()}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
}
