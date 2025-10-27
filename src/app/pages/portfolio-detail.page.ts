import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-portfolio-detail',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Portfolio detail</h1>
  <p class="mt-2 text-slate-600">Details for the selected portfolio.</p>
  <div class="mt-6 p-4 bg-white rounded-md shadow">
    <div class="font-semibold">Allocation</div>
    <ul class="mt-2 text-sm text-slate-500">
      <li>50% Clean Energy ETFs</li>
      <li>30% Solar Infrastructure REITs</li>
      <li>20% Green Bonds</li>
    </ul>
    <div class="mt-4">
      <a href="/portfolios" class="text-[hsl(var(--color-primary))]">Back to portfolios</a>
    </div>
  </div>
</section>
  `
})
export class PortfolioDetailPage {
  constructor(private route: ActivatedRoute) {
    // route.params can be used to fetch slug
  }
}
