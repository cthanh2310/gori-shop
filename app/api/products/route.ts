import { products, getProductBySlug } from "@/data/products";

// Baseline: the UI fetches everything from the browser through this API,
// adding an extra network round trip before any content appears.
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");
  if (slug) {
    const product = getProductBySlug(slug);
    return product ? Response.json(product) : Response.json({ error: "Not found" }, { status: 404 });
  }
  return Response.json(products);
}
