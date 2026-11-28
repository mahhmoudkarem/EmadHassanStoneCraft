import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight, faCheck } from '@fortawesome/free-solid-svg-icons';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';
import { UI } from '../../../../core/data/ui.data';
import { MACHINES, PROCESS } from '../../../../core/data/machines.data';
import { getProduct } from '../../../../core/data/products.data';
import { WHY_US } from '../../../../core/data/services.data';
import { PageHero } from '../../../../shared/components/page-hero/page-hero';
import { CtaSection } from '../../../../shared/components/cta-section/cta-section';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-machines',
  imports: [RouterLink, FontAwesomeModule, PageHero, CtaSection, Reveal],
  styleUrl: './machines.css',
  templateUrl: './machines.html',
})
export class Machines {
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI;
  protected readonly process = PROCESS;
  protected readonly why = WHY_US;
  protected readonly faArrowRight = faArrowRight;
  protected readonly faCheck = faCheck;

  protected readonly machines = MACHINES.map((m) => ({
    ...m,
    productLinks: m.products.map((slug) => getProduct(slug)!).filter(Boolean),
  }));
}
