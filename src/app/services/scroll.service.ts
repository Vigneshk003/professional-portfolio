import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly NAVBAR_HEIGHT = 64;
  private readonly SECTION_IDS = ['home', 'skills', 'projects', 'contact'];

  activeSection$ = new BehaviorSubject<string>('home');

  private isScrolling = false;
  private scrollListenerAttached = false;

  constructor(private ngZone: NgZone) {
    this.attachScrollListener();
  }

  private attachScrollListener(): void {
    if (this.scrollListenerAttached) return;
    this.scrollListenerAttached = true;

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', () => this.onScroll(), { passive: true });
    });
  }

  scrollTo(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (!el) return;

    this.isScrolling = true;
    this.ngZone.run(() => this.activeSection$.next(sectionId));

    const targetY = el.getBoundingClientRect().top + window.scrollY - this.NAVBAR_HEIGHT;
    this.animateScroll(targetY, 1000, () => {
      this.isScrolling = false;
    });
  }

  private animateScroll(targetY: number, duration: number, onDone: () => void): void {
    const startY = window.scrollY;
    const diff = targetY - startY;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const ease =
        progress < 0.5
          ? 8 * progress * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 4) / 2;

      window.scrollTo(0, startY + diff * ease);

      if (elapsed < duration) {
        requestAnimationFrame(step);
      } else {
        onDone();
      }
    };

    requestAnimationFrame(step);
  }

  private onScroll(): void {
    if (this.isScrolling) return;

    let current = 'home';
    const viewportHeight = window.innerHeight;

    for (const id of this.SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        // Section is active when its top crosses into the upper third of the viewport
        if (rect.top <= viewportHeight * 0.35) {
          current = id;
        }
      }
    }

    if (current !== this.activeSection$.value) {
      this.ngZone.run(() => this.activeSection$.next(current));
    }
  }
}
