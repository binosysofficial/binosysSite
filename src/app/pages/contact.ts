import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SHARED } from '../shared/directives';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Icon, ...SHARED],
  template: `
  <section class="page-hero container">
    <span class="eyebrow" reveal>Contact</span>
    <h1 reveal [revealDelay]="100">Let's build <span class="grad-text">together</span></h1>
    <p reveal [revealDelay]="200">Share your product goals or technical requirements. Our architects respond within 24 hours.</p>
  </section>

  <section class="container wrap">
    <aside class="info" reveal>
      @for (c of info; track c.l) {
        <div class="glass item"><span class="ic"><app-icon [name]="c.i" [size]="20" /></span><div><small>{{ c.l }}</small><strong>{{ c.v }}</strong></div></div>
      }
    </aside>

    <div class="glass form-box" reveal [revealDelay]="120">
      @if (sent()) {
        <div class="success">
          <div class="check">✓</div>
          <h2>Inquiry received</h2>
          <p>Thank you — our engineering team will follow up within 24 hours.</p>
          <button class="btn btn-ghost" (click)="reset()" id="contact-again">Send another inquiry</button>
        </div>
      } @else {
        <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
          <div class="two">
            <label><span>Name</span><input id="contact-name" formControlName="name" placeholder="Your name"></label>
            <label><span>Email</span><input id="contact-email" type="email" formControlName="email" placeholder="you@company.com"></label>
          </div>
          <span class="lbl">I'm interested in</span>
          <div class="chips">
            @for (s of serviceOpts; track s) {
              <button type="button" [class.on]="form.value.service === s" (click)="form.patchValue({ service: s })" [id]="'chip-' + $index">{{ s }}</button>
            }
          </div>
          <label><span>Budget</span>
            <select id="contact-budget" formControlName="budget">
              <option>Under $10k</option><option>$10k – $50k</option><option>$50k – $150k</option><option>$150k+</option>
            </select>
          </label>
          <label><span>Project details</span><textarea id="contact-message" rows="5" formControlName="message" placeholder="Tell us about your application, software or SaaS goals..."></textarea></label>
          @if (tried() && form.invalid) { <p class="err">Please fill in your name, a valid email and project details.</p> }
          <div>
            <button class="btn btn-primary" type="submit" id="contact-submit">{{ loading() ? 'Sending…' : 'Send Message →' }}</button>
          </div>
        </form>
      }
    </div>
  </section>
  <div style="height:100px"></div>
  `,
  styles: [`
    .wrap { display: grid; grid-template-columns: 1fr 1.6fr; gap: 28px; align-items: start; }
    .info { display: flex; flex-direction: column; gap: 14px; }
    .item { display: flex; gap: 14px; align-items: center; padding: 20px; }
    .ic { width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(135deg, #fbf1cc, #ebd074); border: 1px solid hsla(38,60%,42%,.22); color: #171410; display: grid; place-items: center; flex: none; }
    .item small { display: block; color: var(--muted); font-size: .8rem; }
    .form-box { padding: 36px; }
    form { display: flex; flex-direction: column; gap: 20px; }
    .two { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
    label { display: flex; flex-direction: column; gap: 7px; }
    label span, .lbl { font-size: .86rem; color: var(--muted); font-weight: 500; }
    .lbl { margin-bottom: -10px; }
    input, textarea, select { font: inherit; font-size: .92rem; color: var(--text); background: #fff; border: 1px solid var(--border);
      border-radius: 10px; padding: 11px 14px; outline: none; transition: border-color .25s, box-shadow .25s; resize: vertical; }
    select option { background: var(--bg-2); }
    input:focus, textarea:focus, select:focus { border-color: var(--gold); box-shadow: 0 0 0 3px hsla(40, 85%, 50%, .16); }
    input.ng-invalid.ng-touched, textarea.ng-invalid.ng-touched { border-color: hsl(350 75% 55%); }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .chips button { font: inherit; font-size: .82rem; font-weight: 500; color: var(--muted); background: #fff; border: 1px solid var(--border); padding: 7px 14px; border-radius: 99px; cursor: pointer; transition: .25s; }
    .chips button.on { background: var(--grad); color: #171410; font-weight: 600; border-color: hsla(38,65%,36%,.3); }
    .err { color: hsl(350 75% 48%); font-size: .86rem; }
    .success { text-align: center; padding: 32px 0; animation: pop .5s var(--ease); }
    .success h2 { font-size: 1.8rem; margin: 16px 0 8px; } .success p { color: var(--muted); margin-bottom: 24px; }
    .check { width: 72px; height: 72px; margin: 0 auto; border-radius: 50%; background: var(--grad); display: grid; place-items: center; font-size: 2rem; color: #171410; box-shadow: 0 12px 30px -10px hsla(38, 70%, 40%, .45); }
    @keyframes pop { from { opacity: 0; transform: scale(.92); } }
    @media (max-width: 860px) { .wrap, .two { grid-template-columns: 1fr; } .form-box { padding: 24px; } }
  `],
})
export class Contact {
  private fb = inject(FormBuilder);
  sent = signal(false); loading = signal(false); tried = signal(false);
  serviceOpts = ['Application', 'Custom Software', 'SaaS Product', 'Advisory / Audit'];
  info = [
    { i: 'mail', l: 'Email', v: 'hello@binosys.dev' },
    { i: 'phone', l: 'Phone', v: '+91 98765 43210' },
    { i: 'pin', l: 'Office', v: 'Chennai, India' },
  ];
  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    service: ['Application'],
    budget: ['$10k – $50k'],
    message: ['', Validators.required],
  });

  submit() {
    this.tried.set(true);
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    setTimeout(() => { this.loading.set(false); this.sent.set(true); }, 1000);
  }
  reset() { this.form.reset(); this.tried.set(false); this.sent.set(false); }
}
