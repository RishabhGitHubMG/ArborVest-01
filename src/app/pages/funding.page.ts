import { Component } from '@angular/core';

@Component({
  selector: 'app-funding',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Funding</h1>
  <p class="mt-2 text-slate-600">Deposit funds to your ArborVest wallet or manage funding methods.</p>

  <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Demo Wallet</h3>
      <p class="text-sm text-slate-500 mt-1">Add simulated funds instantly for learning and testing.</p>
      <div class="mt-3"><button class="px-4 py-2 bg-[hsl(var(--color-primary))] text-white rounded">Add demo funds</button></div>
    </div>

    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Link Bank</h3>
      <p class="text-sm text-slate-500 mt-1">Link a bank account for real deposits (production-only).</p>
      <div class="mt-3"><button class="px-4 py-2 border rounded">Link bank</button></div>
    </div>

    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Add Card</h3>
      <p class="text-sm text-slate-500 mt-1">Use card top-ups where available.</p>
      <div class="mt-3"><button class="px-4 py-2 border rounded">Add card</button></div>
    </div>
  </div>
</section>
  `
})
export class FundingPage {}
