import { Component, Input, OnChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { StrapiService } from '../../core/services/strapi.service';
import { PageEntity } from '../../core/models/strapi.models';

@Component({
  selector: 'app-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page.component.html',
  styleUrl: './page.component.scss',
})
export class PageComponent implements OnChanges {
  private readonly strapi = inject(StrapiService);

  /** Bound from the route via withComponentInputBinding(). */
  @Input() slug = '';

  page$!: Observable<PageEntity | null>;

  ngOnChanges(): void {
    if (this.slug) {
      this.page$ = this.strapi.getPageBySlug(this.slug);
    }
  }
}
