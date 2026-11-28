import { Directive, ElementRef, HostListener, Input, OnDestroy, OnInit, inject } from '@angular/core';

/** Fades/slides element in when it enters the viewport. */
@Directive({ selector: '[reveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  @Input() revealDelay = 0;
  private el = inject(ElementRef<HTMLElement>);
  private io?: IntersectionObserver;

  ngOnInit() {
    const node = this.el.nativeElement as HTMLElement;
    node.classList.add('reveal');
    node.style.transitionDelay = `${this.revealDelay}ms`;
    this.io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { node.classList.add('visible'); this.io?.disconnect(); }
    }, { threshold: 0.15 });
    this.io.observe(node);
  }
  ngOnDestroy() { this.io?.disconnect(); }
}

/** 3D tilt + spotlight following the mouse. */
@Directive({ selector: '[tilt]' })
export class TiltDirective {
  private el = inject(ElementRef<HTMLElement>);

  @HostListener('mousemove', ['$event'])
  move(e: MouseEvent) {
    const n = this.el.nativeElement as HTMLElement;
    const r = n.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    n.style.setProperty('--mx', `${x * 100}%`);
    n.style.setProperty('--my', `${y * 100}%`);
    n.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 3}deg) rotateY(${(x - 0.5) * 3}deg) translateY(-6px)`;
  }
  @HostListener('mouseleave')
  leave() {
    const n = this.el.nativeElement as HTMLElement;
    n.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1), border-color .3s';
    n.style.transform = '';
    setTimeout(() => (n.style.transition = 'border-color .3s'), 600);
  }
}

/** Counts up to a number (supports 1 decimal place) when visible. */
@Directive({ selector: '[countUp]' })
export class CountUpDirective implements OnInit {
  @Input() countUp = 0;
  @Input() suffix = '';
  private el = inject(ElementRef<HTMLElement>);

  ngOnInit() {
    const n = this.el.nativeElement as HTMLElement;
    const decimals = this.countUp % 1 !== 0 ? 1 : 0;
    n.textContent = (decimals ? '0.0' : '0') + this.suffix;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now(), dur = 1600;
      const tick = (t: number) => {
        const p = Math.min((t - start) / dur, 1), eased = 1 - Math.pow(1 - p, 4);
        const val = this.countUp * eased;
        n.textContent = (decimals ? val.toFixed(1) : Math.round(val).toString()) + this.suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(n);
  }
}

/** Element drifts toward the cursor (magnetic buttons). */
@Directive({ selector: '[magnetic]' })
export class MagneticDirective {
  private el = inject(ElementRef<HTMLElement>);
  @HostListener('mousemove', ['$event'])
  move(e: MouseEvent) {
    const n = this.el.nativeElement as HTMLElement, r = n.getBoundingClientRect();
    n.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
  }
  @HostListener('mouseleave') leave() { (this.el.nativeElement as HTMLElement).style.transform = ''; }
}

export const SHARED = [RevealDirective, TiltDirective, CountUpDirective, MagneticDirective];
