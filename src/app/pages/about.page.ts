import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">About ArborVest</h1>
  <p class="mt-2 text-slate-600">We make investing accessible for beginners through automated micro-investing and themed portfolios.</p>

  <div class="mt-6">
    <h2 class="font-semibold">Our mission</h2>
    <p class="text-sm text-slate-500 mt-2">To turn small, consistent actions into long-term financial growth.</p>
  </div>
</section>
  `
})
export class AboutPage {}
