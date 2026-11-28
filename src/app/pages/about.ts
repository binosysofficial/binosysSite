import { Component } from '@angular/core';
import { SHARED } from '../shared/directives';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-about',
  imports: [Icon, ...SHARED],
  template: `
  <section class="page-hero container">
    <span class="eyebrow" reveal>About Binosys</span>
    <h1 reveal [revealDelay]="100">Engineering rigor, <span class="grad-text">built to earn trust</span></h1>
    <p reveal [revealDelay]="200">We are a software engineering studio building dependable applications, enterprise software and SaaS platforms for ambitious teams.</p>
  </section>

  <section class="container grid grid-3">
    @for (v of values; track v.t; let i = $index) {
      <div class="card glass" tilt reveal [revealDelay]="i * 100">
        <div class="icon"><app-icon [name]="v.i" [size]="22" /></div>
        <h3>{{ v.t }}</h3>
        <p>{{ v.d }}</p>
      </div>
    }
  </section>

  <section class="section container">
    <div class="section-head" reveal>
      <span class="eyebrow">Leadership</span>
      <h2>Meet the <span class="grad-text">team</span></h2>
    </div>
    <div class="grid grid-4">
      @for (m of team; track m.n; let i = $index) {
        <div class="member glass card" tilt reveal [revealDelay]="i * 80">
          <div class="avatar" [style.background]="m.g">{{ m.n[0] }}</div>
          <h3>{{ m.n }}</h3>
          <p>{{ m.r }}</p>
        </div>
      }
    </div>
  </section>
  `,
  styles: [`
    .member { text-align: center; }
    .avatar { width: 84px; height: 84px; border-radius: 50%; margin: 0 auto 18px; display: grid; place-items: center;
      font-family: 'Outfit'; font-size: 2rem; font-weight: 700; color: #171410;
      border: 1px solid hsla(38, 60%, 42%, .25); box-shadow: 0 12px 28px -10px hsla(38, 70%, 35%, .35); }
    .member h3 { font-size: 1.15rem; margin-bottom: 4px; }
  `],
})
export class About {
  values = [
    { i: 'target', t: 'Mission', d: 'Empower startups and enterprises with applications and software engineered for speed, clarity and long-term scale.' },
    { i: 'eye', t: 'Vision', d: 'To be the most trusted software engineering partner for the next generation of digital businesses.' },
    { i: 'gem', t: 'Values', d: 'Architectural craftsmanship, radical transparency and measurable outcomes for every client.' },
  ];
  team = [
    { n: 'Founder', r: 'CEO & Product Strategy', g: 'linear-gradient(135deg,#f8e9b0,#d4a438)' },
    { n: 'Co-Founder', r: 'CTO & Systems Architecture', g: 'linear-gradient(135deg,#f3da86,#c28e20)' },
    { n: 'Design Lead', r: 'UI/UX & Product Design', g: 'linear-gradient(135deg,#faf0ca,#dfb447)' },
    { n: 'Engineering Lead', r: 'Cloud, DevOps & SaaS', g: 'linear-gradient(135deg,#efd072,#b68316)' },
  ];
}
