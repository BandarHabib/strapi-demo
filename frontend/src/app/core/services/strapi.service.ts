import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  FaqEntity,
  MenuItemEntity,
  PageEntity,
  ServiceCategoryEntity,
  ServiceItemEntity,
  StrapiCollectionResponse,
  StrapiSingleResponse,
} from '../models/strapi.models';

/**
 * Thin Strapi v5 REST client.
 * In the Kentico EtimadPortal stack, equivalent calls were made via
 * MVC controllers + Kentico's DocumentQuery / PageRetriever APIs.
 */
@Injectable({ providedIn: 'root' })
export class StrapiService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.strapi.apiUrl;

  // -------- Pages --------
  getPages(): Observable<PageEntity[]> {
    const params = new HttpParams().set('populate', '*').set('sort', 'title:asc');
    return this.http
      .get<StrapiCollectionResponse<PageEntity>>(`${this.api}/pages`, { params })
      .pipe(map((r) => r.data));
  }

  getPageBySlug(slug: string): Observable<PageEntity | null> {
    const params = new HttpParams()
      .set('filters[slug][$eq]', slug)
      .set('populate', '*');
    return this.http
      .get<StrapiCollectionResponse<PageEntity>>(`${this.api}/pages`, { params })
      .pipe(map((r) => r.data[0] ?? null));
  }

  // -------- Service catalogue --------
  getServiceCategories(): Observable<ServiceCategoryEntity[]> {
    const params = new HttpParams()
      .set('populate[services][populate]', '*')
      .set('sort', 'order:asc');
    return this.http
      .get<StrapiCollectionResponse<ServiceCategoryEntity>>(
        `${this.api}/service-categories`,
        { params },
      )
      .pipe(map((r) => r.data));
  }

  getFeaturedServices(): Observable<ServiceItemEntity[]> {
    const params = new HttpParams()
      .set('filters[isFeatured][$eq]', 'true')
      .set('populate', '*');
    return this.http
      .get<StrapiCollectionResponse<ServiceItemEntity>>(`${this.api}/service-items`, { params })
      .pipe(map((r) => r.data));
  }

  // -------- FAQ --------
  getFaqs(): Observable<FaqEntity[]> {
    const params = new HttpParams().set('sort', 'order:asc');
    return this.http
      .get<StrapiCollectionResponse<FaqEntity>>(`${this.api}/faqs`, { params })
      .pipe(map((r) => r.data));
  }

  // -------- Navigation --------
  getMenu(): Observable<MenuItemEntity[]> {
    const params = new HttpParams()
      .set('filters[parent][id][$null]', 'true')
      .set('populate[children]', 'true')
      .set('sort', 'order:asc');
    return this.http
      .get<StrapiCollectionResponse<MenuItemEntity>>(`${this.api}/menu-items`, { params })
      .pipe(map((r) => r.data));
  }
}
