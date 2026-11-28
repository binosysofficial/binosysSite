import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';

/** Interactive constellation background that reacts to the cursor. */
@Component({
  selector: 'app-particles',
  template: `<canvas #c></canvas>`,
  styles: [`:host{position:absolute;inset:0;display:block} canvas{width:100%;height:100%;display:block}`],
})
export class Particles implements AfterViewInit, OnDestroy {
  @ViewChild('c') canvas!: ElementRef<HTMLCanvasElement>;
  private raf = 0;
  private mouse = { x: -9999, y: -9999 };
  private cleanup: (() => void)[] = [];

  ngAfterViewInit() {
    const cv = this.canvas.nativeElement, ctx = cv.getContext('2d')!;
    let w = 0, h = 0, pts: { x: number; y: number; vx: number; vy: number }[] = [];
    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = cv.offsetWidth; h = cv.offsetHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(110, Math.floor((w * h) / 12000));
      pts = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 }));
    };
    const onMove = (e: MouseEvent) => { const r = cv.getBoundingClientRect(); this.mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; };
    resize();
    addEventListener('resize', resize); addEventListener('mousemove', onMove);
    this.cleanup.push(() => removeEventListener('resize', resize), () => removeEventListener('mousemove', onMove));

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const dx = p.x - this.mouse.x, dy = p.y - this.mouse.y, d = Math.hypot(dx, dy);
        if (d < 140) { p.x += dx / d * 1.5; p.y += dy / d * 1.5; }
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.fillStyle = 'hsla(30, 85%, 45%,.8)';
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2); ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          ctx.strokeStyle = `hsla(40, 90%, 50%,${(1 - d / 130) * .35})`;
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      this.raf = requestAnimationFrame(loop);
    };
    loop();
  }
  ngOnDestroy() { cancelAnimationFrame(this.raf); this.cleanup.forEach(f => f()); }
}
