export type AvailabilityStatus = "in_stock" | "limited" | "out_of_season" | "coming_soon";

export interface ProductImage {
  id: string;
  file_url: string;
  alt_text: string | null;
  sort_order: number;
}

export interface ProductListItem {
  id: string;
  name: string;
  slug: string;
  variety: string | null;
  grade: string | null;
  packaging_options: string | null;
  availability_status: AvailabilityStatus;
  images: ProductImage[];
}

export interface ProductDetail extends ProductListItem {
  sku: string;
  description: string | null;
  country_of_origin: string;
  growing_location: string | null;
  color: string | null;
  size_caliber: string | null;
  minimum_order_quantity: string | null;
  harvest_season: string | null;
  technical_specifications: string | null;
  seo_title: string | null;
  seo_description: string | null;
}

export interface InquiryPayload {
  full_name: string;
  company_name: string;
  country: string;
  email: string;
  phone: string;
  product_id?: string;
  required_quantity?: string;
  destination_city?: string;
  packaging_preference?: string;
  preferred_delivery_date?: string;
  additional_requirements?: string;
}
