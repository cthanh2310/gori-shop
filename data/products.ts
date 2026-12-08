export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  description: string;
  imageUrl: string;
  createdAt: string;
};

const categories = ["Health", "Travel", "Home", "Life", "Accident"];
const adjectives = ["Basic", "Plus", "Premium", "Family", "Senior", "Student", "Gold", "Silver", "Flex", "Care"];

// 50 fake insurance-style products, deterministic so builds are comparable.
export const products: Product[] = Array.from({ length: 50 }, (_, i) => {
  const id = i + 1;
  const category = categories[i % categories.length];
  const adjective = adjectives[i % adjectives.length];
  const name = `${category} ${adjective} ${id}`;
  const slug = name.toLowerCase().replace(/\s+/g, "-");
  return {
    id,
    slug,
    name,
    category,
    price: 50 + ((id * 37) % 450),
    description:
      `${name} is a ${category.toLowerCase()} insurance plan designed for customers of different ages. ` +
      "It covers common scenarios, offers flexible monthly payments and can be upgraded at any time.",
    // Deliberately oversized images (2400x1600) for the baseline.
    imageUrl: `https://picsum.photos/seed/${slug}/2400/1600`,
    createdAt: new Date(Date.UTC(2026, 0, 1 + id)).toISOString(),
  };
});

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
