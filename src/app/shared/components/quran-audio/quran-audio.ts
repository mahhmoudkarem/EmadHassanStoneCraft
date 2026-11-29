import { Component, DestroyRef, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faStop } from '@fortawesome/free-solid-svg-icons';
import { LanguageService } from '../../../core/services/LanguageService/language-service';
import { SITE_CONFIG } from '../../../core/config/site-config';
import { UI } from '../../../core/data/ui.data';

const PLAYED_KEY = 'emadhassan-quran-played';
const GESTURES = ['pointerdown', 'touchend', 'keydown', 'click'] as const;

/**
 * تلاوة القرآن عند فتح الموقع:
 * - بتستنى SITE_CONFIG.quranAudio.delayMs وبعدين تشتغل مرة واحدة (من غير تكرار).
 * - بتشتغل مرة واحدة في الزيارة (sessionStorage): التنقل بين الصفحات أو الريفرش ما يعيدهاش.
 * - المتصفحات بتمنع تشغيل الصوت تلقائيًا قبل ما الزائر يلمس الصفحة،
 *   فلو اتمنعت بتشتغل مع أول لمسة/ضغطة بعد انتهاء المدة.
 * - زرار "إيقاف التلاوة" بيظهر بس وهي شغالة.
 */
@Component({
  selector: 'app-quran-audio',
  imports: [FontAwesomeModule],
  styleUrl: './quran-audio.css',
  templateUrl: './quran-audio.html',
})
export class QuranAudio {
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI;
  protected readonly faStop = faStop;
  protected readonly playing = signal(false);

  private audio?: HTMLAudioElement;
  private due = false; // المدة خلصت ومستنيين نشغّل
  private unlocked = false;
  private done = false;
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    try {
      if (sessionStorage.getItem(PLAYED_KEY)) return;
    } catch {
      /* storage مقفول: نكمل عادي */
    }

    const audio = new Audio(SITE_CONFIG.quranAudio.src);
    audio.preload = 'auto';
    audio.loop = false;
    audio.addEventListener('ended', () => this.finish());
    this.audio = audio;

    GESTURES.forEach((e) => document.addEventListener(e, this.onGesture, { passive: true }));
    this.timer = setTimeout(() => {
      this.due = true;
      this.tryPlay();
    }, SITE_CONFIG.quranAudio.delayMs);

    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.timer);
      this.removeGestures();
      audio.pause();
    });
  }

  /** أول تفاعل من الزائر: لو المدة خلصت نشغّل، لو لسه "نفتح" الصوت (مهم للآيفون) */
  private readonly onGesture = (): void => {
    if (!this.audio || this.done) return;
    if (this.due) {
      this.tryPlay();
      return;
    }
    if (this.unlocked) return;
    this.unlocked = true;
    const a = this.audio;
    a.muted = true;
    a.play()
      .then(() => {
        if (this.due && !this.done) return; // المدة خلصت أثناء الفتح
        a.pause();
        a.currentTime = 0;
        a.muted = false;
      })
      .catch(() => (a.muted = false));
  };

  private tryPlay(): void {
    const a = this.audio;
    if (!a || this.done || this.playing()) return;
    a.muted = false;
    a.currentTime = 0;
    a.play()
      .then(() => {
        this.playing.set(true);
        this.removeGestures();
        try {
          sessionStorage.setItem(PLAYED_KEY, '1');
        } catch {
          /* ignore */
        }
      })
      .catch(() => {
        /* اتمنعت: هنشغّلها مع أول تفاعل (المستمعين لسه شغالين) */
      });
  }

  stop(): void {
    this.audio?.pause();
    this.finish();
  }

  private finish(): void {
    this.done = true;
    this.playing.set(false);
    this.removeGestures();
  }

  private removeGestures(): void {
    GESTURES.forEach((e) => document.removeEventListener(e, this.onGesture));
  }
}
