import { Component, DestroyRef, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPlay, faStop } from '@fortawesome/free-solid-svg-icons';
import { LanguageService } from '../../../core/services/LanguageService/language-service';
import { SITE_CONFIG } from '../../../core/config/site-config';
import { UI } from '../../../core/data/ui.data';

const PLAYED_KEY = 'emadhassan-quran-played';
// بس الأحداث اللي المتصفح (خصوصًا الآيفون) بيعتبرها "تفاعل" يسمح بتشغيل الصوت
const GESTURES = ['touchend', 'click', 'keydown'] as const;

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
  protected readonly faPlay = faPlay;
  protected readonly playing = signal(false);
  /** المتصفح منع التشغيل التلقائي: بنظهر زرار "تشغيل التلاوة" */
  protected readonly blocked = signal(false);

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

  /** أول تفاعل من الزائر: لو المدة خلصت نشغّل، لو لسه "نفتح" الصوت عشان يشتغل في ميعاده */
  private readonly onGesture = (): void => {
    const a = this.audio;
    if (!a || this.done) return;
    if (this.due) {
      this.tryPlay();
      return;
    }
    if (this.unlocked) return;
    // play ثم pause فورًا جوه نفس اللمسة: الآيفون بيعتبر العنصر "مسموح" بعد كده ومفيش صوت بيطلع
    this.unlocked = true;
    a.play().catch(() => (this.unlocked = false));
    a.pause();
    a.currentTime = 0;
  };

  private tryPlay(): void {
    const a = this.audio;
    if (!a || this.done || this.playing()) return;
    a.muted = false;
    a.currentTime = 0;
    a.play()
      .then(() => {
        this.playing.set(true);
        this.blocked.set(false);
        this.removeGestures();
        try {
          sessionStorage.setItem(PLAYED_KEY, '1');
        } catch {
          /* ignore */
        }
      })
      .catch(() => {
        // اتمنعت: بنظهر زرار التشغيل، وأي لمسة في الصفحة بتشغّلها
        this.blocked.set(true);
      });
  }

  play(): void {
    this.tryPlay();
  }

  stop(): void {
    this.audio?.pause();
    this.finish();
  }

  private finish(): void {
    this.done = true;
    this.playing.set(false);
    this.blocked.set(false);
    this.removeGestures();
  }

  private removeGestures(): void {
    GESTURES.forEach((e) => document.removeEventListener(e, this.onGesture));
  }
}
