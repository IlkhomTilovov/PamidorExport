import type { InquiryPayload, ProductDetail, ProductListItem } from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });

  if (!res.ok) {
    throw new Error(`API request failed: ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export function getProducts(): Promise<ProductListItem[]> {
  return apiFetch<ProductListItem[]>("/products", { cache: "no-store" });
}

export function getProductBySlug(slug: string): Promise<ProductDetail> {
  return apiFetch<ProductDetail>(`/products/${slug}`, { cache: "no-store" });
}

export function submitInquiry(payload: InquiryPayload) {
  return apiFetch("/inquiries", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
