import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolios',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Portfolios</h1>
  <p class="mt-2 text-slate-600">Browse curated themed portfolios designed for different goals and risk tolerances.</p>

  <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    <!-- cards are placeholders; replace with dynamic data -->
    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Green Economy</h3>
      <p class="text-sm text-slate-500 mt-1">Clean energy, renewables, and sustainable infrastructure.</p>
      <div class="mt-3 flex justify-between items-center">
        <div class="text-sm text-slate-500">Risk: Balanced</div>
        <a href="/portfolios/green-economy" class="text-[hsl(var(--color-primary))]">View</a>
      </div>
    </div>

    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Global Tech</h3>
      <p class="text-sm text-slate-500 mt-1">Exposure to leading global technology companies.</p>
      <div class="mt-3 flex justify-between items-center">
        <div class="text-sm text-slate-500">Risk: Growth</div>
        <a href="/portfolios/global-tech" class="text-[hsl(var(--color-primary))]">View</a>
      </div>
    </div>

    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Healthcare Innovation</h3>
      <p class="text-sm text-slate-500 mt-1">Companies advancing medical technology and biotech.</p>
      <div class="mt-3 flex justify-between items-center">
        <div class="text-sm text-slate-500">Risk: Moderate</div>
        <a href="/portfolios/healthcare-innovation" class="text-[hsl(var(--color-primary))]">View</a>
      </div>
    </div>
  </div>
</section>
  `
})
export class PortfoliosPage {}
