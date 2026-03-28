import { Directive, ElementRef, Input, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appCountUp]',
  standalone: true,
})
export class CountUpDirective implements OnInit, OnDestroy {
  @Input('appCountUp') targetValue = '';
  @Input() countDuration = 1500;

  private observer!: IntersectionObserver;
  private hasAnimated = false;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    const element = this.el.nativeElement;
    element.textContent = '0';

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasAnimated) {
            this.hasAnimated = true;
            this.animate();
            this.observer.unobserve(element);
          }
        });
      },
      { threshold: 0.3 },
    );

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private animate(): void {
    // Extract numeric part and suffix (e.g. "60+" → 60, "+")
    const match = this.targetValue.match(/^(\d+(?:\.\d+)?)(.*)/);
    if (!match) {
      this.el.nativeElement.textContent = this.targetValue;
      return;
    }

    const endValue = parseFloat(match[1]);
    const suffix = match[2] || '';
    const isDecimal = match[1].includes('.');
    const startTime = performance.now();

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / this.countDuration, 1);

      // Ease out cubic for a nice deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = eased * endValue;

      if (isDecimal) {
        this.el.nativeElement.textContent = currentValue.toFixed(2) + suffix;
      } else {
        this.el.nativeElement.textContent = Math.floor(currentValue) + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        // Ensure final value is exact
        this.el.nativeElement.textContent = this.targetValue;
      }
    };

    requestAnimationFrame(step);
  }
}
