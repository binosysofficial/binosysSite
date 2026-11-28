import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SHARED } from '../shared/directives';
import { SERVICES } from '../shared/data';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-services',
  imports: [RouterLink, Icon, ...SHARED],
  template: `
  <section class="page-hero container">
    <span class="eyebrow" reveal>Our Services</span>
    <h1 reveal [revealDelay]="100">Engineering that <span class="grad-text">scales with you</span></h1>
    <p reveal [revealDelay]="200">Whether you need a customer-facing application, custom enterprise software, or a multi-tenant SaaS platform, we deliver with senior engineering discipline.</p>
  </section>

  <section class="container list">
    @for (s of services; track s.title; let i = $index) {
      <article class="row glass card" tilt reveal [class.flip]="i % 2">
        <div class="visual"><span><app-icon [name]="s.icon" [size]="72" /></span></div>
        <div class="body">
          <span class="idx grad-text">0{{ i + 1 }}</span>
          <h2>{{ s.title }}</h2>
          <p>{{ s.desc }}</p>
          <ul>
            @for (p of s.points; track p) { <li>{{ p }}</li> }
          </ul>
          <a routerLink="/contact" class="btn btn-primary" magnetic [id]="'svc-cta-' + i">Discuss your project →</a>
        </div>
      </article>
    }
  </section>
  <div style="height:100px"></div>
  `,
  styles: [`
    .list { display: flex; flex-direction: column; gap: 28px; }
    .row { display: grid; grid-template-columns: 1fr 1.45fr; gap: 40px; align-items: center; padding: 36px; }
    .row.flip .visual { order: 2; }
    .visual { aspect-ratio: 4/3; border-radius: 16px; display: grid; place-items: center; position: relative; overflow: hidden;
      background: radial-gradient(circle at 30% 30%, #faf0ca, transparent 62%), radial-gradient(circle at 75% 75%, #f0d479, transparent 65%), var(--bg-2); border: 1px solid var(--border); }
    .visual span { color: #171410; width: 136px; height: 136px; border-radius: 28px; background: #fff; border: 1px solid var(--border); display: grid; place-items: center; box-shadow: var(--shadow); }
    .idx { font-family: 'Outfit'; font-weight: 800; font-size: 1rem; }
    .body h2 { font-size: clamp(1.6rem, 3vw, 2.2rem); margin: 6px 0 12px; }
    .body p { margin-bottom: 20px; font-size: .98rem; }
    ul { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 24px; font-size: .9rem; color: var(--muted); }
    li { display: flex; gap: 9px; align-items: center; }
    li::before { content: '✓'; width: 20px; height: 20px; flex: none; border-radius: 50%; display: grid; place-items: center; font-size: .68rem; font-weight: 700; background: var(--grad); color: #171410; }
    @media (max-width: 800px) { .row { grid-template-columns: 1fr; padding: 24px; } .row.flip .visual { order: 0; } ul { grid-template-columns: 1fr; } }
  `],
})
export class Services { services = SERVICES; }
