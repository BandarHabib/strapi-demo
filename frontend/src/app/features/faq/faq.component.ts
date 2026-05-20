import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { NcgrAccordionModule } from '@ncgr-ui/accordion';
import { NcgrTagModule } from '@ncgr-ui/tag';
import { StrapiService } from '../../core/services/strapi.service';
import { FaqEntity } from '../../core/models/strapi.models';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, NcgrAccordionModule, NcgrTagModule],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
})
export class FaqComponent implements OnInit {
  private readonly strapi = inject(StrapiService);
  faqs$!: Observable<FaqEntity[]>;

  ngOnInit(): void {
    this.faqs$ = this.strapi.getFaqs();
  }
}
