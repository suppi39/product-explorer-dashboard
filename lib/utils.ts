export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function filterProducts(
  products: Array<{ title: string; category: string }>,
  searchQuery: string,
  category: string
): Array<{ title: string; category: string }> {
  let filtered = products;

  // Filter by category
  if (category && category !== "all") {
    filtered = filtered.filter((product) => product.category === category);
  }

  // Filter by search query
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter((product) =>
      product.title.toLowerCase().includes(query)
    );
  }

  return filtered;
}

export function sortProducts<T extends { title: string; price: number }>(
  products: T[],
  sortOption: "default" | "price-asc" | "price-desc" | "name-asc" | "name-desc"
): T[] {
  const sorted = [...products];

  switch (sortOption) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "name-asc":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case "name-desc":
      return sorted.sort((a, b) => b.title.localeCompare(a.title));
    default:
      return sorted;
  }
}
