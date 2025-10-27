import { Component } from '@angular/core';

@Component({
  selector: 'app-learn',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Learn</h1>
  <p class="mt-2 text-slate-600">Short lessons to help you understand investing basics.</p>

  <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Dollar-cost averaging</h3>
      <p class="text-sm text-slate-500 mt-1">Invest consistently to smooth market timing risk.</p>
    </div>
    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Diversification</h3>
      <p class="text-sm text-slate-500 mt-1">Spread risk across assets to reduce volatility.</p>
    </div>
  </div>
</section>
  `
})
export class LearnPage {}
