import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';
import { UI } from '../../../../core/data/ui.data';
import { STONES } from '../../../../core/data/stones.data';
import { PRODUCTS } from '../../../../core/data/products.data';
import { PageHero } from '../../../../shared/components/page-hero/page-hero';
import { CtaSection } from '../../../../shared/components/cta-section/cta-section';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-stones',
  imports: [RouterLink, PageHero, CtaSection, Reveal],
  styleUrl: './stones.css',
  templateUrl: './stones.html',
})
export class Stones {
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI;
  protected readonly groups = [
    { title: UI.stones.stonesTitle, items: STONES.filter((s) => s.kind === 'stone') },
    { title: UI.stones.marbleTitle, items: STONES.filter((s) => s.kind === 'marble') },
  ];
  protected readonly products = PRODUCTS;
}
