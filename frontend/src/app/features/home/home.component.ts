import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { NcgrCardModule } from '@ncgr-ui/card';
import { NcgrButtonModule } from '@ncgr-ui/button';
import { NcgrBadgeModule } from '@ncgr-ui/badge';
import { StrapiService } from '../../core/services/strapi.service';
import { ServiceItemEntity } from '../../core/models/strapi.models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, NcgrCardModule, NcgrButtonModule, NcgrBadgeModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  private readonly strapi = inject(StrapiService);
  featured$!: Observable<ServiceItemEntity[]>;

  ngOnInit(): void {
    this.featured$ = this.strapi.getFeaturedServices();
  }
}
