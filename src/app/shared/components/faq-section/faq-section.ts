import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../core/services/LanguageService/language-service';
import { UI } from '../../../core/data/ui.data';
import { FAQ } from '../../../core/data/stones.data';
import { Reveal } from '../../directives/reveal';

/** أسئلة شائعة (النص ظاهر في الصفحة + نفس الأسئلة بتتبعت لجوجل FAQPage من app.routes) */
@Component({
  selector: 'app-faq-section',
  imports: [RouterLink, Reveal],
  styleUrl: './faq-section.css',
  templateUrl: './faq-section.html',
})
export class FaqSection {
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI;
  protected readonly faq = FAQ;
}
