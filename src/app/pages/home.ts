import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SHARED } from '../shared/directives';
import { Icon } from '../shared/icon';
import { ENGINEERING_PRINCIPLES, SERVICES, STEPS, TECH, TESTIMONIALS } from '../shared/data';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon, ...SHARED],
  template: `
  <!-- HERO -->
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="eyebrow" reveal>Applications · Custom Software · SaaS</span>
        <h1 reveal [revealDelay]="80">Trusted software engineering, <span class="grad-text">built to last.</span></h1>
        <p reveal [revealDelay]="160">We partner with founders and enterprises to architect, build and scale reliable applications, custom software and cloud SaaS services.</p>
        <div class="hero-cta" reveal [revealDelay]="240">
          <a routerLink="/contact" class="btn btn-primary" id="hero-start">Schedule Consultation</a>
          <a routerLink="/services" class="btn btn-ghost" id="hero-services">Explore Services</a>
        </div>
        <ul class="assure" reveal [revealDelay]="320">
          <li><app-icon name="shield" [size]="16" /> NDA & 100% IP ownership</li>
          <li><app-icon name="check" [size]="16" /> Automated QA & reviews</li>
          <li><app-icon name="users" [size]="16" /> Senior-led delivery</li>
        </ul>
      </div>

      <!-- Executive product & engineering telemetry mockup -->
      <div class="mock" reveal [revealDelay]="180">
        <div class="mock-bar"><i></i><i></i><i></i><span>platform.binosys.dev/overview</span></div>
        <div class="mock-body">
          <aside><b></b><b class="on"></b><b></b><b></b><b></b></aside>
          <div class="mock-main">
            <div class="kpis">
              <div><small>Production Uptime</small><strong>99.98%</strong><em>SLA verified</em></div>
              <div><small>Active Tenants</small><strong>12,483</strong><em>+14.2% MoM</em></div>
              <div><small>Release Cadence</small><strong>2 Weeks</strong><em>CI/CD green</em></div>
            </div>
            <div class="chart">
              <small>Platform throughput & reliability</small>
              <svg viewBox="0 0 300 96" preserveAspectRatio="none">
                <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4a438" stop-opacity=".38"/><stop offset="1" stop-color="#d4a438" stop-opacity="0"/></linearGradient></defs>
                <path d="M0,84 L25,78 50,80 75,66 100,68 125,54 150,56 175,42 200,44 225,30 250,24 275,18 300,10 L300,96 L0,96Z" fill="url(#g)"/>
                <path class="line" d="M0,84 L25,78 50,80 75,66 100,68 125,54 150,56 175,42 200,44 225,30 250,24 275,18 300,10" fill="none" stroke="#b68316" stroke-width="2.2"/>
              </svg>
            </div>
            <div class="rows">
              @for (r of rows; track r.n) {
                <div><span class="av">{{ r.n[0] }}</span>{{ r.n }}<em [class]="r.c">{{ r.s }}</em></div>
              }
            </div>
          </div>
        </div>
        <div class="float-card glass"><app-icon name="shield" [size]="18" /><div><strong>Zero-Downtime</strong><small>Automated CI/CD & tests</small></div></div>
      </div>
    </div>
  </section>

  <!-- TECH MARQUEE -->
  <section class="trust container" reveal>
    <p>Core engineering stack</p>
    <div class="marquee"><div class="track">
      @for (t of techLoop; track $index) { <span>{{ t }}</span> }
    </div></div>
  </section>

  <!-- SERVICES -->
  <section class="section container" id="services">
    <div class="section-head" reveal>
      <span class="eyebrow">What We Build</span>
      <h2>Applications, software & <span class="grad-text">SaaS services</span></h2>
      <p>Focused capabilities designed to take your product from concept to dependable production scale.</p>
    </div>
    <div class="grid grid-3">
      @for (s of services; track s.title; let i = $index) {
        <article class="card glass" tilt reveal [revealDelay]="i * 100">
          <div class="icon"><app-icon [name]="s.icon" [size]="22" /></div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.desc }}</p>
          <ul class="mini">@for (p of s.points.slice(0, 3); track p) { <li>{{ p }}</li> }</ul>
          <a routerLink="/services" class="more">Explore capability →</a>
        </article>
      }
    </div>
  </section>

  <!-- ENGINEERING PRINCIPLES -->
  <section class="section container" style="padding-top: 10px;">
    <div class="section-head" reveal>
      <span class="eyebrow">Engineering Standards</span>
      <h2>Trusted <span class="grad-text">engineering thoughts</span> behind every build</h2>
      <p>Great software is defined by the discipline beneath the interface — clean architecture, security and predictable delivery.</p>
    </div>
    <div class="grid grid-4">
      @for (p of principles; track p.title; let i = $index) {
        <article class="card glass" tilt reveal [revealDelay]="i * 90">
          <div class="p-head">
            <div class="icon"><app-icon [name]="p.icon" [size]="20" /></div>
            <span class="p-tag">{{ p.tag }}</span>
          </div>
          <h3>{{ p.title }}</h3>
          <p>{{ p.desc }}</p>
        </article>
      }
    </div>
  </section>

  <!-- STATS BAND -->
  <section class="band">
    <div class="container stats">
      @for (s of stats; track s.l; let i = $index) {
        <div class="stat" reveal [revealDelay]="i * 80">
          <strong [countUp]="s.v" [suffix]="s.s"></strong>
          <span>{{ s.l }}</span>
        </div>
      }
    </div>
  </section>

  <!-- SELECTED WORK / CASE STUDIES -->
  <section class="section container">
    <div class="section-head" reveal>
      <span class="eyebrow">Selected Work</span>
      <h2>Engineered outcomes <span class="grad-text">in production</span></h2>
      <p>Representative builds across SaaS platforms, custom enterprise software and consumer applications.</p>
    </div>
    <div class="grid grid-3">
      @for (c of cases; track c.t; let i = $index) {
        <article class="case card glass" tilt reveal [revealDelay]="i * 100">
          <div class="case-top" [style.background]="c.bg"><span class="tag">{{ c.tag }}</span><strong>{{ c.m }}</strong><small>{{ c.ml }}</small></div>
          <div class="case-body">
            <h3>{{ c.t }}</h3>
            <p>{{ c.d }}</p>
            <div class="chips">@for (s of c.stack; track s) { <span>{{ s }}</span> }</div>
          </div>
        </article>
      }
    </div>
  </section>

  <!-- PROCESS -->
  <section class="section container" style="padding-top: 10px;">
    <div class="section-head" reveal>
      <span class="eyebrow">How We Deliver</span>
      <h2>Transparent <span class="grad-text">engineering workflow</span></h2>
    </div>
    <div class="grid grid-4">
      @for (s of steps; track s.n; let i = $index) {
        <div class="card glass step" reveal [revealDelay]="i * 90">
          <span class="num">{{ s.n }}</span>
          <h3>{{ s.t }}</h3>
          <p>{{ s.d }}</p>
        </div>
      }
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="section container" style="padding-top: 10px;">
    <div class="section-head" reveal>
      <span class="eyebrow">Client Trust</span>
      <h2>Verified <span class="grad-text">leadership feedback</span></h2>
    </div>
    <div class="grid grid-3">
      @for (t of testimonials; track t.n; let i = $index) {
        <figure class="card glass quote" reveal [revealDelay]="i * 100">
          <div class="stars">★★★★★</div>
          <blockquote>“{{ t.q }}”</blockquote>
          <figcaption><span class="av">{{ t.n[0] }}</span><div><strong>{{ t.n }}</strong><small>{{ t.r }}</small></div></figcaption>
        </figure>
      }
    </div>
  </section>

  <!-- FAQ -->
  <section class="section container" style="padding-top: 10px;">
    <div class="section-head" reveal>
      <span class="eyebrow">FAQ</span>
      <h2>Common <span class="grad-text">questions</span></h2>
    </div>
    <div class="faq">
      @for (f of faqs; track f.q; let i = $index) {
        <div class="glass item" [class.open]="open() === i" reveal [revealDelay]="i * 60">
          <button (click)="open.set(open() === i ? -1 : i)" [id]="'faq-' + i">{{ f.q }}<span>+</span></button>
          <div class="ans"><p>{{ f.a }}</p></div>
        </div>
      }
    </div>
  </section>

  <!-- CTA -->
  <section class="section container" style="padding-top: 0;">
    <div class="cta" reveal>
      <div>
        <h2>Ready to build dependable software?</h2>
        <p>Book a 30-minute architecture & scope discussion with our engineering leads.</p>
      </div>
      <a routerLink="/contact" class="btn btn-dark" id="cta-book">Talk to an Architect →</a>
    </div>
  </section>
  `,
  styles: [`
    .hero { padding: 136px 0 68px; }
    .hero-grid { display: grid; grid-template-columns: 1.05fr 1fr; gap: 52px; align-items: center; }
    .hero h1 { font-size: clamp(2.2rem, 4.4vw, 3.45rem); margin-bottom: 18px; }
    .hero p { color: var(--muted); font-size: 1.06rem; max-width: 540px; margin-bottom: 28px; }
    .hero-cta { display: flex; gap: 10px; flex-wrap: wrap; }
    .assure { list-style: none; display: flex; flex-wrap: wrap; gap: 20px; margin-top: 28px; color: var(--muted); font-size: .85rem; }
    .assure li { display: flex; align-items: center; gap: 6px; } .assure app-icon { color: var(--gold-deep); }

    .mock { position: relative; background: #fff; border: 1px solid var(--border); border-radius: 14px; box-shadow: 0 32px 64px -26px hsla(35,55%,22%,.28); }
    .mock-bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; border-bottom: 1px solid var(--border); background: #faf7ee; border-radius: 14px 14px 0 0; }
    .mock-bar i { width: 9px; height: 9px; border-radius: 50%; background: hsl(40 20% 82%); }
    .mock-bar span { margin-left: 10px; font-size: .72rem; color: var(--muted); background: #fff; border: 1px solid var(--border); padding: 2px 10px; border-radius: 5px; }
    .mock-body { display: flex; }
    .mock aside { width: 46px; padding: 14px 0; display: flex; flex-direction: column; align-items: center; gap: 12px; border-right: 1px solid var(--border); }
    .mock aside b { width: 20px; height: 20px; border-radius: 5px; background: hsl(42 25% 91%); } .mock aside b.on { background: var(--grad); }
    .mock-main { flex: 1; padding: 16px; display: flex; flex-direction: column; gap: 12px; }
    .kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .kpis div { border: 1px solid var(--border); border-radius: 9px; padding: 9px 10px; }
    .kpis small, .chart small { display: block; font-size: .66rem; color: var(--muted); }
    .kpis strong { display: block; font-size: .98rem; margin: 2px 0; }
    .kpis em { font-style: normal; font-size: .66rem; color: hsl(142 55% 32%); font-weight: 600; }
    .chart { border: 1px solid var(--border); border-radius: 9px; padding: 10px 12px; }
    .chart svg { width: 100%; height: 96px; margin-top: 4px; }
    .line { stroke-dasharray: 500; stroke-dashoffset: 500; animation: draw 2s .4s var(--ease) forwards; }
    @keyframes draw { to { stroke-dashoffset: 0; } }
    .rows div { display: flex; align-items: center; gap: 8px; font-size: .78rem; padding: 6px 0; border-bottom: 1px solid var(--border); }
    .rows div:last-child { border: 0; }
    .rows em { margin-left: auto; font-style: normal; font-size: .66rem; padding: 2px 8px; border-radius: 99px; font-weight: 600; }
    .ok { background: hsl(142 55% 92%); color: hsl(142 55% 28%); } .pend { background: #faf0cc; color: var(--gold-deep); }
    .av { width: 24px; height: 24px; border-radius: 50%; background: var(--grad); color: #171410; display: grid; place-items: center; font-size: .7rem; font-weight: 700; flex: none; }
    .float-card { position: absolute; left: -28px; bottom: 28px; display: flex; gap: 10px; align-items: center; padding: 11px 14px; border-radius: 12px; animation: bob 5s ease-in-out infinite; }
    .float-card app-icon { color: var(--gold-deep); } .float-card strong { display: block; font-size: .92rem; } .float-card small { color: var(--muted); font-size: .72rem; }
    @keyframes bob { 50% { transform: translateY(-8px); } }

    .trust { text-align: center; padding-bottom: 24px; }
    .trust p { font-size: .74rem; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); margin-bottom: 16px; font-weight: 600; }
    .marquee { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
    .track { display: flex; gap: 50px; width: max-content; animation: marquee 42s linear infinite; }
    .track span { font-family: 'Outfit'; font-size: 1.15rem; font-weight: 600; color: hsl(34 14% 58%); white-space: nowrap; }
    @keyframes marquee { to { transform: translateX(-50%); } }

    .mini { list-style: none; margin-top: 14px; display: flex; flex-direction: column; gap: 6px; font-size: .88rem; color: var(--muted); }
    .mini li::before { content: '✓'; color: var(--gold-deep); font-weight: 700; margin-right: 8px; }
    .more { display: inline-block; margin-top: 18px; color: var(--gold-deep); font-size: .86rem; font-weight: 600; transition: transform .25s; }
    .more:hover { transform: translateX(4px); }

    .p-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
    .p-head .icon { margin-bottom: 0; }
    .p-tag { font-size: .7rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--gold-deep); background: #faf3dc; padding: 3px 9px; border-radius: 99px; }

    .band { background: #171410; color: #fff; padding: 52px 0; }
    .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; text-align: center; }
    .stat strong { display: block; font-family: 'Outfit'; font-size: 2.5rem; font-weight: 700; color: #f3da86; }
    .stat span { color: hsl(40 15% 74%); font-size: .9rem; }

    .case { padding: 0; }
    .case-top { padding: 24px; color: #171410; border-bottom: 1px solid var(--border); }
    .case-top .tag { font-size: .7rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; background: hsla(0,0%,100%,.72); padding: 3px 9px; border-radius: 99px; }
    .case-top strong { display: block; font-family: 'Outfit'; font-size: 2.3rem; font-weight: 700; margin-top: 14px; line-height: 1; }
    .case-top small { font-weight: 500; font-size: .86rem; }
    .case-body { padding: 24px; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px; }
    .chips span { font-size: .72rem; padding: 3px 9px; border-radius: 6px; background: #faf3dc; color: var(--gold-deep); font-weight: 500; }

    .step .num { display: inline-block; font-family: 'Outfit'; font-weight: 700; font-size: .88rem; color: var(--gold-deep); background: #faf3dc; padding: 4px 10px; border-radius: 7px; margin-bottom: 14px; }

    .quote { display: flex; flex-direction: column; }
    .stars { color: var(--gold); letter-spacing: 2px; font-size: .9rem; margin-bottom: 12px; }
    .quote blockquote { color: var(--text); font-size: .95rem; flex: 1; margin-bottom: 20px; }
    .quote figcaption { display: flex; gap: 10px; align-items: center; }
    .quote .av { width: 38px; height: 38px; font-size: .92rem; }
    .quote small { display: block; color: var(--muted); font-size: .82rem; }

    .faq { max-width: 780px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; }
    .faq .item { border-radius: 12px; overflow: hidden; }
    .faq button { width: 100%; text-align: left; background: none; border: 0; font: 600 .96rem 'Inter'; color: var(--text); padding: 18px 22px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; }
    .faq button span { font-size: 1.25rem; color: var(--gold-deep); transition: transform .25s; }
    .faq .open button span { transform: rotate(45deg); }
    .ans { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .35s var(--ease); }
    .ans p { overflow: hidden; padding: 0 22px; color: var(--muted); font-size: .92rem; }
    .open .ans { grid-template-rows: 1fr; } .open .ans p { padding-bottom: 18px; }

    .cta { background: linear-gradient(135deg, #fbf0c7 0%, #e7c25b 100%); border: 1px solid hsla(38,60%,40%,.24); border-radius: 18px; padding: 44px 48px; display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap;
      box-shadow: 0 24px 50px -26px hsla(38,75%,32%,.45); }
    .cta h2 { font-size: clamp(1.5rem, 3vw, 2.2rem); color: #171410; margin-bottom: 6px; }
    .cta p { color: #3d3322; font-size: .96rem; }

    @media (max-width: 960px) {
      .hero-grid { grid-template-columns: 1fr; } .float-card { left: 10px; bottom: -20px; }
      .stats { grid-template-columns: 1fr 1fr; } .cta { padding: 32px 24px; }
    }
  `],
})
export class Home {
  services = SERVICES;
  principles = ENGINEERING_PRINCIPLES;
  steps = STEPS;
  testimonials = TESTIMONIALS;
  techLoop = [...TECH, ...TECH];
  open = signal(0);
  rows = [
    { n: 'LedgerLoop — SaaS Release v2.4', s: 'Deployed', c: 'ok' },
    { n: 'Kinetic ERP — API Integration', s: 'Verified', c: 'ok' },
    { n: 'Fitly App — Security Audit', s: 'Scheduled', c: 'pend' },
  ];
  stats = [
    { v: 50, s: '+', l: 'Applications & Systems Shipped' },
    { v: 98, s: '%', l: 'Client Retention' },
    { v: 12, s: '+', l: 'Countries Served' },
    { v: 99.9, s: '%', l: 'Cloud Production Uptime' },
  ];
  cases = [
    { tag: 'SaaS Platform', m: '3.2×', ml: 'ARR growth in 9 months', t: 'LedgerLoop — Accounting SaaS', d: 'Multi-tenant invoicing, tax & reconciliation platform serving 4,000+ SMBs.', stack: ['Angular', 'Node.js', 'AWS'], bg: 'linear-gradient(135deg,#fbf2ce,#f0d479)' },
    { tag: 'Custom Software', m: '30h', ml: 'ops time saved weekly', t: 'Kinetic — Fleet & Dispatch ERP', d: 'Custom software unifying dispatch, inventory and billing across 300+ vehicles.', stack: ['TypeScript', 'Azure', 'PostgreSQL'], bg: 'linear-gradient(135deg,#f8ecc2,#e6c05a)' },
    { tag: 'Mobile Application', m: '250K', ml: 'downloads · 4.8★ rating', t: 'Fitly — Connected Health App', d: 'Cross-platform mobile app with wearable sync and low-latency coaching feeds.', stack: ['Flutter', 'Firebase', 'Python'], bg: 'linear-gradient(135deg,#fcf4d8,#eccb6a)' },
  ];
  faqs = [
    { q: 'How much does a typical project cost?', a: 'Pricing depends on scope and complexity. Focused MVPs typically start around $10k, while custom software and SaaS platforms are scoped after discovery with a transparent fixed or milestone estimate.' },
    { q: 'How long does it take to build an application?', a: 'A focused MVP typically ships in 8–14 weeks. Larger enterprise software or multi-tenant SaaS platforms are delivered in two-week sprint increments.' },
    { q: 'Do I own the source code and IP?', a: 'Yes. We sign an NDA before technical discussions and transfer 100% of source code, repositories and intellectual property to you.' },
    { q: 'Do you provide maintenance and SLA support?', a: 'Yes. Every launch can transition into an SLA-backed support plan covering uptime monitoring, security patching, cloud optimization and new features.' },
  ];
}
