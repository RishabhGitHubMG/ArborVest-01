import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [RouterLink],
  template: `
<section class="lg:flex lg:items-center lg:justify-between gap-10">
  <div class="lg:w-1/2">
    <h1 class="text-4xl md:text-5xl font-serif font-bold text-slate-900">Micro-Investment Platforms for Beginners</h1>
    <p class="mt-4 text-slate-600">These user-friendly platforms enable automatic investments of small amounts into diversified portfolios or themed assets like green energy or tech. By lowering the financial and knowledge barriers to entry, they open the door to investing for a wider audience.</p>

    <div class="mt-6 flex gap-3">
      <a routerLink="/auth" class="px-5 py-3 bg-[hsl(var(--color-primary))] text-white rounded-md">Get started — Create an account</a>
      <a routerLink="/how-it-works" class="px-5 py-3 border rounded-md">How it works</a>
    </div>

    <div class="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="p-4 bg-white rounded-md shadow">
        <h3 class="font-semibold">Automatic Investing</h3>
        <p class="text-sm text-slate-500 mt-1">Set up recurring deposits or enable round-ups from purchases so every small amount is invested automatically.</p>
      </div>
      <div class="p-4 bg-white rounded-md shadow">
        <h3 class="font-semibold">Themed & Diversified Portfolios</h3>
        <p class="text-sm text-slate-500 mt-1">Invest in curated themes like Green Energy or Global Tech, each balanced across multiple instruments to reduce single-stock risk.</p>
      </div>
      <div class="p-4 bg-white rounded-md shadow">
        <h3 class="font-semibold">Fractional Ownership</h3>
        <p class="text-sm text-slate-500 mt-1">Buy fractional shares of high-value assets so your full contribution is put to work, even with very small amounts.</p>
      </div>
    </div>

    <div class="mt-8 bg-white p-4 rounded-md border text-sm text-slate-600">
      <h4 class="font-semibold">Why micro-investing matters</h4>
      <p class="mt-2">Micro-investing lowers the entry barrier for new investors, builds consistent saving habits, and democratizes access to diversified portfolios. It is ideal for learners, younger investors, and those testing investing strategies without committing large capital.</p>
    </div>
  </div>

  <aside class="lg:w-1/2 mt-8 lg:mt-0">
    <div class="bg-white p-6 rounded-2xl shadow-lg">
      <div class="flex items-center justify-between">
        <div>
          <div class="text-xs text-slate-500">Demo Balance</div>
          <div class="text-2xl font-bold mt-1">$0.00</div>
        </div>
        <div class="text-right text-sm text-slate-500">Demo mode — simulated funds</div>
      </div>

      <div class="mt-4 h-32 bg-gradient-to-r from-slate-50 to-white rounded-md flex items-center justify-center text-slate-400">Demo portfolio snapshot</div>

      <div class="mt-4 flex justify-between text-sm text-slate-500">
        <div>Allocation preview</div>
        <div>Fees visible on portfolio pages</div>
      </div>

      <div class="mt-4 grid grid-cols-2 gap-2">
        <a routerLink="/portfolios" class="px-3 py-2 bg-[hsl(var(--color-primary))] text-white rounded text-center text-sm">Browse portfolios</a>
        <a routerLink="/learn" class="px-3 py-2 border rounded text-center text-sm">Learn investing</a>
      </div>
    </div>
  </aside>
</section>

<section class="mt-12">
  <h2 class="text-2xl font-semibold">Featured portfolios</h2>
  <p class="text-sm text-slate-500 mt-2">Hand-picked portfolios built for beginners, with clear risk labels and transparent fees.</p>

  <div class="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Green Economy</h3>
      <p class="text-sm text-slate-500 mt-1">Focuses on clean energy, renewables, and sustainable infrastructure. Balanced risk and steady income components.</p>
      <div class="mt-3 flex items-center justify-between">
        <div class="text-sm text-slate-500">Risk: Balanced</div>
        <a routerLink="/portfolios/green-economy" class="text-sm text-[hsl(var(--color-primary))]">View</a>
      </div>
    </div>

    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Global Tech</h3>
      <p class="text-sm text-slate-500 mt-1">Targets high-growth global technology companies and innovators across regions.</p>
      <div class="mt-3 flex items-center justify-between">
        <div class="text-sm text-slate-500">Risk: Growth</div>
        <a routerLink="/portfolios/global-tech" class="text-sm text-[hsl(var(--color-primary))]">View</a>
      </div>
    </div>

    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Healthcare Innovation</h3>
      <p class="text-sm text-slate-500 mt-1">Exposure to companies pushing medical and biotech innovations.</p>
      <div class="mt-3 flex items-center justify-between">
        <div class="text-sm text-slate-500">Risk: Moderate</div>
        <a routerLink="/portfolios/healthcare-innovation" class="text-sm text-[hsl(var(--color-primary))]">View</a>
      </div>
    </div>
  </div>
</section>
  `
})
export class HomePage {}
