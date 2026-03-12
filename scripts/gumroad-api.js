import fetch from 'node-fetch';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const BASE_URL = 'https://api.gumroad.com/v2';

function requireToken() {
  const token = process.env.GUMROAD_ACCESS_TOKEN;
  if (!token) {
    throw new Error('GUMROAD_ACCESS_TOKEN not set. Add it to .env before live Gumroad API calls.');
  }
  return token;
}

function authParams() {
  return { access_token: requireToken() };
}

async function apiRequest(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`API error ${res.status}: ${text}`);
    }
    const data = await res.json();
    if (!data.success) {
      throw new Error(`API call failed: ${data.message || 'Unknown error'}`);
    }
    return data;
  } finally {
    clearTimeout(timeout);
  }
}

export async function createProduct({ name, description, price, tags = [] }) {
  const body = new URLSearchParams({
    ...authParams(),
    name,
    description,
    price: Math.round(price * 100),
    tags: tags.join(','),
    published: 'false',
  });

  const data = await apiRequest(`${BASE_URL}/products`, {
    method: 'POST',
    body,
  });

  console.log(`Product created: ${data.product.id}`);
  return data.product;
}

export async function uploadFile(productId, filePath) {
  const token = requireToken();

  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  const form = new FormData();
  form.append('access_token', token);
  form.append('product_files[]', fs.createReadStream(filePath), {
    filename: path.basename(filePath),
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120000);

  try {
    const res = await fetch(`${BASE_URL}/products/${productId}`, {
      method: 'PUT',
      headers: form.getHeaders(),
      body: form,
      signal: controller.signal,
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`File upload error ${res.status}: ${text}`);
    }

    const data = await res.json();
    if (!data.success) {
      throw new Error(`File upload failed: ${data.message}`);
    }
    console.log(`File uploaded: ${path.basename(filePath)}`);
    return data.product;
  } finally {
    clearTimeout(timeout);
  }
}

export async function publishProduct(productId) {
  const body = new URLSearchParams({
    ...authParams(),
    published: 'true',
  });

  const data = await apiRequest(`${BASE_URL}/products/${productId}`, {
    method: 'PUT',
    body,
  });

  console.log(`Published: https://gumroad.com/l/${data.product.short_url}`);
  return data.product;
}

export async function getProduct(productId) {
  const params = new URLSearchParams(authParams());
  const data = await apiRequest(`${BASE_URL}/products/${productId}?${params}`);
  return data.product;
}

export async function getAllProducts() {
  const params = new URLSearchParams(authParams());
  const data = await apiRequest(`${BASE_URL}/products?${params}`);
  return data.products;
}

export async function getSales({ after, before, productId } = {}) {
  const params = new URLSearchParams(authParams());
  if (after) params.set('after', after);
  if (before) params.set('before', before);
  if (productId) params.set('product_id', productId);

  const data = await apiRequest(`${BASE_URL}/sales?${params}`);
  return data.sales;
}

export async function updateProduct(productId, updates) {
  const body = new URLSearchParams({
    ...authParams(),
    ...updates,
  });

  const data = await apiRequest(`${BASE_URL}/products/${productId}`, {
    method: 'PUT',
    body,
  });
  return data.product;
}

export async function deleteProduct(productId) {
  const params = new URLSearchParams(authParams());
  await apiRequest(`${BASE_URL}/products/${productId}?${params}`, {
    method: 'DELETE',
  });
  console.log(`Product ${productId} deleted`);
  return true;
}
