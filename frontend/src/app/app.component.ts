import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NcgrHeaderModule, IHeaderData } from '@ncgr-ui/header';
import { NcgrFooterModule, IFooterData } from '@ncgr-ui/footer';
import { StrapiService } from './core/services/strapi.service';
import { MenuItemEntity } from './core/models/strapi.models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NcgrHeaderModule, NcgrFooterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  private readonly strapi = inject(StrapiService);

  headerData: IHeaderData = {
    logoImageUrl: '/assets/logo.png',
    logoRouterLink: '/',
  };

  footerData: IFooterData = {
    servicesSectionLinks: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'FAQ', url: '/faq' },
    ],
  };

  menu: MenuItemEntity[] = [];

  ngOnInit(): void {
    this.strapi.getMenu().subscribe(items => {
      this.menu = items;
      this.headerData = {
        ...this.headerData,
        links: items.map(item => ({ label: item.label, routerLink: item.url })),
      };
    });
  }
}
