import { Component } from '@angular/core';

@Component({
  selector: 'app-pricing',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Pricing</h1>
  <p class="mt-2 text-slate-600">Transparent fees: platform fee and any underlying fund expenses.</p>

  <div class="mt-6 p-4 bg-white rounded-md shadow">
    <div class="font-semibold">Platform management fee</div>
    <div class="mt-2 text-sm text-slate-500">0.25% annual management fee (example)</div>
  </div>
</section>
  `
})
export class PricingPage {}
