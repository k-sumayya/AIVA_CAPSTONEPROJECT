/**
 * Product API Service Layer
 * 
 * Provides an abstraction for data fetching. When a Node/Express + Prisma
 * backend is available, switch USE_MOCK to false or set VITE_USE_REAL_API=true.
 */

import { INITIAL_PRODUCTS } from '../data/mockProducts';

// Increment version to guarantee fresh images override stale localStorage
const STORAGE_KEY = 'aiva_artisan_products_v3';
const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// Use mock localStorage only when running in Demo Preview mode (no MongoDB)
function isMockMode() {
  return sessionStorage.getItem('aiva_demo_seller') === 'true';
}

/**
 * Initialize mock storage in localStorage if not present
 */
function getStoredProducts() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    const parsed = JSON.parse(stored);
    
    const initialProductsById = Object.fromEntries(INITIAL_PRODUCTS.map(p => [p.id, p]));
    const storedIds = new Set(parsed.map(p => p.id));
    const reconciled = [
      ...parsed.map(product => {
        const initialProduct = initialProductsById[product.id];
        if (!initialProduct) {
          return {
            ...product,
            batchStatus: product.batchStatus || 'ACTIVE',
            batchId: product.batchId || 'current',
            batchName: product.batchName || 'Current Collection',
          };
        }
        return {
          ...product,
          imageUrl: initialProduct.imageUrl,
          batchId: product.batchId || initialProduct.batchId,
          batchName: product.batchName || initialProduct.batchName,
          batchStatus: product.batchStatus || initialProduct.batchStatus,
          launchedAt: product.launchedAt || initialProduct.launchedAt,
          archivedAt: product.archivedAt ?? initialProduct.archivedAt,
          batchUnitsSold: product.batchUnitsSold ?? initialProduct.batchUnitsSold,
          batchStockLeft: product.batchStockLeft ?? initialProduct.batchStockLeft,
        };
      }),
      ...INITIAL_PRODUCTS.filter(product => !storedIds.has(product.id)),
    ];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(reconciled));
    return reconciled;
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
  const { search = '', category = 'all', sort = 'newest', batch = 'ACTIVE' } = options;

  if (isMockMode()) {
    // Simulate real network latency (300ms)
    await new Promise((res) => setTimeout(res, 250));

    let products = [...getStoredProducts()];

    products = products.filter(product =>
      (product.batchStatus || 'ACTIVE') === batch
    );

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
  if (batch) params.append('batchStatus', batch);

  const res = await fetch(`${BASE_URL}/products?${params.toString()}`, {
    credentials: 'include',
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

/**
 * GET /api/products/:id
 */
export async function getProductById(id) {
  if (isMockMode()) {
    await new Promise((res) => setTimeout(res, 150));
    const products = getStoredProducts();
    const found = products.find((p) => p.id === id);
    if (!found) throw new Error(`Product ${id} not found`);
    return found;
  }

  const res = await fetch(`${BASE_URL}/products/${id}`, {
    credentials: 'include',
  });
  if (!res.ok) throw new Error(`Failed to fetch product ${id}`);
  return res.json();
}

/**
 * POST /api/products
 */
export async function createProduct(productData) {
  if (isMockMode()) {
    await new Promise((res) => setTimeout(res, 350));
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
      imageUrl: productData.imageUrl || '/images/terracotta-mug.jpg',
      tags: Array.isArray(productData.tags) 
        ? productData.tags 
        : (productData.tags || '').split(',').map((t) => t.trim()).filter(Boolean),
      craftMeta: productData.craftMeta || 'Handcrafted in Artisan Guild Workshop',
      status: computeStatus(stockNumber, thresholdNumber),
      createdAt: new Date().toISOString(),
      batchId: 'current',
      batchName: 'Current Collection',
      batchStatus: 'ACTIVE',
      launchedAt: new Date().toISOString(),
      archivedAt: null,
      favorite: false
    };

    const updated = [newProduct, ...products];
    saveStoredProducts(updated);
    return newProduct;
  }

  const res = await fetch(`${BASE_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(productData),
  });
  if (!res.ok) throw new Error(`Failed to create product: ${res.statusText}`);
  return res.json();
}

/**
 * PATCH /api/products/:id/stock (Inline Stock Update)
 */
export async function updateProductStock(id, newStock) {
  if (isMockMode()) {
    await new Promise((res) => setTimeout(res, 150));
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
    credentials: 'include',
    body: JSON.stringify({ stock: newStock }),
  });
  if (!res.ok) throw new Error(`Failed to update stock`);
  return res.json();
}

/**
 * PATCH /api/products/:id
 */
export async function updateProduct(id, updates) {
  if (isMockMode()) {
    await new Promise((res) => setTimeout(res, 200));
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
    credentials: 'include',
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error(`Failed to update product`);
  return res.json();
}

/**
 * DELETE /api/products/:id
 */
export async function deleteProduct(id) {
  if (isMockMode()) {
    await new Promise((res) => setTimeout(res, 200));
    const products = getStoredProducts();
    const filtered = products.filter((p) => p.id !== id);
    saveStoredProducts(filtered);
    return { success: true, id };
  }

  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!res.ok) throw new Error(`Failed to delete product`);
  return res.json();
}

/**
 * Toggle favorite
 */
export async function toggleFavorite(id) {
  if (isMockMode()) {
    const products = getStoredProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index !== -1) {
      products[index].favorite = !products[index].favorite;
      saveStoredProducts(products);

      // Sync starred state back to Dashboard ('aiva_demo_crafts')
      try {
        const dashboardCrafts = JSON.parse(localStorage.getItem('aiva_demo_crafts') || '[]');
        if (Array.isArray(dashboardCrafts) && dashboardCrafts.length > 0) {
          const synced = dashboardCrafts.map((c) =>
            c.name?.toLowerCase() === products[index].name?.toLowerCase()
              ? { ...c, isStarred: products[index].favorite }
              : c
          );
          localStorage.setItem('aiva_demo_crafts', JSON.stringify(synced));
        }
      } catch {
        // Ignore storage errors
      }

      return products[index];
    }
    return null;
  }

  const res = await fetch(`${BASE_URL}/products/${id}/favorite`, {
    method: 'PATCH',
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Failed to toggle favorite');
  return res.json();
}

/**
 * Reset local storage back to initial 6 craft items
 */
export function resetMockData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
  return INITIAL_PRODUCTS;
}
