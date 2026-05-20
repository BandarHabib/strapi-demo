import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { NcgrCardModule } from '@ncgr-ui/card';
import { NcgrTagModule } from '@ncgr-ui/tag';
import { NcgrBadgeModule } from '@ncgr-ui/badge';
import { StrapiService } from '../../core/services/strapi.service';
import { ServiceCategoryEntity } from '../../core/models/strapi.models';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, NcgrCardModule, NcgrTagModule, NcgrBadgeModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesComponent implements OnInit {
  private readonly strapi = inject(StrapiService);
  categories$!: Observable<ServiceCategoryEntity[]>;

  ngOnInit(): void {
    this.categories$ = this.strapi.getServiceCategories();
  }
}
