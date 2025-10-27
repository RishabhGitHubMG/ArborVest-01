import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Dashboard</h1>
  <p class="mt-2 text-slate-600">Your investments at a glance.</p>

  <div class="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div class="lg:col-span-2 p-4 bg-white rounded-md shadow">
      <div class="flex items-center justify-between">
        <div>
          <div class="text-xs text-slate-500">Total balance</div>
          <div class="text-2xl font-bold">$1,234.56</div>
        </div>
        <div class="text-sm text-green-600">+3.4% (30d)</div>
      </div>

      <div class="mt-6">
        <h3 class="font-semibold">Your portfolios</h3>
        <div class="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="p-3 bg-gray-50 rounded">Green Economy — $500.00</div>
          <div class="p-3 bg-gray-50 rounded">Global Tech — $450.00</div>
        </div>
      </div>
    </div>

    <aside class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Recent activity</h3>
      <ul class="mt-3 text-sm text-slate-600 space-y-2">
        <li>$10 deposited — Demo wallet</li>
        <li>Recurring order executed — $5 to Global Tech</li>
      </ul>
    </aside>
  </div>
</section>
  `
})
export class DashboardPage {}
