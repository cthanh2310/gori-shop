import { Suspense } from "react";
import ProductClient from "@/components/ProductClient";

// BASELINE: the server only sends a "Loading…" shell; the product itself is
// fetched in the browser by ProductClient (bad for LCP and for SEO bots).
export default function ProductPage() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <ProductClient />
    </Suspense>
  );
}
