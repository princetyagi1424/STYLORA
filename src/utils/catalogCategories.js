export function getCatalogCategories(products = []) {
  const categories = new Set(
    products
      .map((product) => String(product?.category ?? '').trim())
      .filter(Boolean),
  );

  return ['All', ...Array.from(categories).sort((a, b) => a.localeCompare(b))];
}
