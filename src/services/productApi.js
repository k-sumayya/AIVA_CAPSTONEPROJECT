/**
 * Product API Service Layer
 * 
 * Provides an abstraction for data fetching. When a Node/Express + Prisma
 * backend is available, switch USE_MOCK to false or set VITE_USE_REAL_API=true.
 */

import { INITIAL_PRODUCTS } from '../data/mockProducts';

const STORAGE_KEY = 'aiva_artisan_products_v2';
const USE_MOCK = import.meta.env.VITE_USE_REAL_API !== 'true';
const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// Map of legacy broken URLs to verified working URLs for auto-healing
const HEAL_URLS = {
  'https://images.unsplash.com/photo-1595079672139-5470805086ae?auto=format&fit=crop&w=800&q=80': 'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1584285418504-00ec1ec4b961?auto=format&fit=crop&w=800&q=80': 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80': 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
};

/**
 * Initialize mock storage in localStorage if not present or healed
 */
function getStoredProducts() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }

    let parsed = JSON.parse(stored);
    
    // Auto-heal broken legacy URLs if found in localStorage
    let healed = false;
    parsed = parsed.map(p => {
      if (HEAL_URLS[p.imageUrl]) {
        healed = true;
        return { ...p, imageUrl: HEAL_URLS[p.imageUrl] };
      }
      return p;
    });

    if (healed) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }

    return parsed;
  } catch (err) {
    console.warn("Storage access failed, using memory mock:", err);
    return INITIAL_PRODUCTS;
  }
}

function saveStoredProducts(products) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (err) {
    console.error("Failed to save to local storage:", err);
  }
}

/**
 * Calculate dynamic status from stock and threshold
 */
function computeStatus(stock, threshold = 4) {
  if (stock <= 0) return 'OUT_OF_STOCK';
  if (stock <= threshold) return 'LOW_STOCK';
  return 'IN_STOCK';
}

/**
 * GET /api/products
 * Supports optional search, category, and sorting
 */
export async function getProducts(options = {}) {
  const { search = '', category = 'all', sort = 'newest' } = options;

  if (USE_MOCK) {
    // Simulate real network latency (300ms)
    await new Promise((res) => setTimeout(res, 350));

    let products = [...getStoredProducts()];

    // Filter by category
    if (category && category !== 'all') {
      products = products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter by search query (name, category, tags, description, craftMeta)
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      products = products.filter((p) => {
        const inName = p.name.toLowerCase().includes(q);
        const inCategory = p.category.toLowerCase().includes(q);
        const inDesc = p.description.toLowerCase().includes(q);
        const inMeta = (p.craftMeta || '').toLowerCase().includes(q);
        const inTags = (p.tags || []).some((tag) => tag.toLowerCase().includes(q));
        return inName || inCategory || inDesc || inMeta || inTags;
      });
    }

    // Sort
    switch (sort) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'low-stock':
        products.sort((a, b) => a.stock - b.stock);
        break;
      case 'newest':
      default:
        products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }

    return products;
  }

  // Real backend call
  const params = new URLSearchParams();
  if (category && category !== 'all') params.append('category', category);
  if (search) params.append('search', search);
  if (sort) params.append('sort', sort);

  const res = await fetch(`${BASE_URL}/products?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

/**
 * GET /api/products/:id
 */
export async function getProductById(id) {
  if (USE_MOCK) {
    await new Promise((res) => setTimeout(res, 150));
    const products = getStoredProducts();
    const found = products.find((p) => p.id === id);
    if (!found) throw new Error(`Product ${id} not found`);
    return found;
  }

  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch product ${id}`);
  return res.json();
}

/**
 * POST /api/products
 */
export async function createProduct(productData) {
  if (USE_MOCK) {
    await new Promise((res) => setTimeout(res, 400));
    const products = getStoredProducts();

    const stockNumber = Number(productData.stock) || 0;
    const thresholdNumber = Number(productData.lowStockThreshold) || 3;

    const newProduct = {
      id: `prod-${Date.now()}`,
      name: productData.name.trim(),
      category: productData.category,
      description: productData.description.trim(),
      price: Number(productData.price) || 0,
      wholesalePrice: Number(productData.wholesalePrice) || 0,
      stock: stockNumber,
      lowStockThreshold: thresholdNumber,
      imageUrl: productData.imageUrl || 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      tags: Array.isArray(productData.tags) 
        ? productData.tags 
        : (productData.tags || '').split(',').map((t) => t.trim()).filter(Boolean),
      craftMeta: productData.craftMeta || 'Handcrafted in Artisan Guild Workshop',
      status: computeStatus(stockNumber, thresholdNumber),
      createdAt: new Date().toISOString(),
      favorite: false
    };

    const updated = [newProduct, ...products];
    saveStoredProducts(updated);
    return newProduct;
  }

  const res = await fetch(`${BASE_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  if (!res.ok) throw new Error(`Failed to create product: ${res.statusText}`);
  return res.json();
}

/**
 * PATCH /api/products/:id/stock (Inline Stock Update)
 */
export async function updateProductStock(id, newStock) {
  if (USE_MOCK) {
    await new Promise((res) => setTimeout(res, 200));
    const products = getStoredProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) throw new Error(`Product ${id} not found`);

    const safeStock = Math.max(0, Number(newStock) || 0);
    const updatedProduct = {
      ...products[index],
      stock: safeStock,
      status: computeStatus(safeStock, products[index].lowStockThreshold)
    };

    products[index] = updatedProduct;
    saveStoredProducts(products);
    return updatedProduct;
  }

  const res = await fetch(`${BASE_URL}/products/${id}/stock`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stock: newStock }),
  });
  if (!res.ok) throw new Error(`Failed to update stock`);
  return res.json();
}

/**
 * PATCH /api/products/:id
 */
export async function updateProduct(id, updates) {
  if (USE_MOCK) {
    await new Promise((res) => setTimeout(res, 250));
    const products = getStoredProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) throw new Error(`Product ${id} not found`);

    const stock = updates.stock !== undefined ? Number(updates.stock) : products[index].stock;
    const threshold = updates.lowStockThreshold !== undefined ? Number(updates.lowStockThreshold) : products[index].lowStockThreshold;

    const updated = {
      ...products[index],
      ...updates,
      stock,
      status: computeStatus(stock, threshold)
    };

    products[index] = updated;
    saveStoredProducts(products);
    return updated;
  }

  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error(`Failed to update product`);
  return res.json();
}

/**
 * DELETE /api/products/:id
 */
export async function deleteProduct(id) {
  if (USE_MOCK) {
    await new Promise((res) => setTimeout(res, 250));
    const products = getStoredProducts();
    const filtered = products.filter((p) => p.id !== id);
    saveStoredProducts(filtered);
    return { success: true, id };
  }

  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error(`Failed to delete product`);
  return res.json();
}

/**
 * Toggle favorite
 */
export async function toggleFavorite(id) {
  if (USE_MOCK) {
    const products = getStoredProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index !== -1) {
      products[index].favorite = !products[index].favorite;
      saveStoredProducts(products);
      return products[index];
    }
    return null;
  }
  return null;
}

/**
 * Reset local storage back to initial 6 craft items
 */
export function resetMockData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
  return INITIAL_PRODUCTS;
}
