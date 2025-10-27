import { Component } from '@angular/core';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">How ArborVest works</h1>
  <p class="mt-3 text-slate-600">Simple steps to start investing: create an account, pick a theme, fund your wallet, set recurring investments, and track progress.</p>

  <div class="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
    <div class="p-4 bg-white rounded-md shadow">
      <div class="font-semibold">1. Create an account</div>
      <p class="text-sm text-slate-500 mt-1">Sign up with email and choose your region and preferred currency.</p>
    </div>
    <div class="p-4 bg-white rounded-md shadow">
      <div class="font-semibold">2. Choose a theme</div>
      <p class="text-sm text-slate-500 mt-1">Browse curated portfolios and pick one that matches your goals.</p>
    </div>
    <div class="p-4 bg-white rounded-md shadow">
      <div class="font-semibold">3. Fund your wallet</div>
      <p class="text-sm text-slate-500 mt-1">Add funds via demo wallet or connect a bank in production.</p>
    </div>
    <div class="p-4 bg-white rounded-md shadow">
      <div class="font-semibold">4. Set your schedule</div>
      <p class="text-sm text-slate-500 mt-1">Set recurring contributions or round-ups and let ArborVest invest automatically.</p>
    </div>
  </div>
</section>
  `
})
export class HowItWorksPage {}
