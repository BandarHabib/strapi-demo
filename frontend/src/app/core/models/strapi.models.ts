/**
 * Strapi v5 response shapes.
 * Replaces what a Kentico Page Type / WebPart would have given you
 * in the EtimadPortal MVC views.
 */

export interface StrapiMedia {
  id: number;
  documentId: string;
  url: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
}

export interface StrapiMeta {
  pagination?: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}

export interface StrapiCollectionResponse<T> {
  data: T[];
  meta: StrapiMeta;
}

export interface StrapiSingleResponse<T> {
  data: T;
  meta: StrapiMeta;
}

export interface PageEntity {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  summary?: string;
  body?: string;
  pageType?: 'simple' | 'landing' | 'about' | 'policy' | 'release';
  seoTitle?: string;
  seoDescription?: string;
  heroImage?: StrapiMedia | null;
  publishedAt?: string;
}

export interface ServiceCategoryEntity {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  description?: string;
  order?: number;
  icon?: StrapiMedia | null;
  services?: ServiceItemEntity[];
}

export interface ServiceItemEntity {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  shortDescription?: string;
  description?: string;
  url?: string;
  audience?: 'individuals' | 'businesses' | 'government' | 'all';
  isFeatured?: boolean;
  icon?: StrapiMedia | null;
  category?: ServiceCategoryEntity;
}

export interface FaqEntity {
  id: number;
  documentId: string;
  question: string;
  answer: string;
  category?: string;
  order?: number;
  file?: StrapiMedia | null;
}

export interface MenuItemEntity {
  id: number;
  documentId: string;
  label: string;
  url: string;
  order?: number;
  openInNewTab?: boolean;
  children?: MenuItemEntity[];
}
