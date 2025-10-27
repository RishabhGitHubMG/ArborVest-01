import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
<footer class="bg-slate-50 border-t mt-12">
  <div class="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-6 text-sm text-slate-700">
    <div>
      <div class="font-semibold">ArborVest</div>
      <div class="mt-2 text-xs text-slate-500">Invest small. Grow steady.</div>
    </div>
    <div>
      <div class="font-semibold">Product</div>
      <ul class="mt-2 space-y-1">
        <li><a class="hover:underline" href="/portfolios">Portfolios</a></li>
        <li><a class="hover:underline" href="/pricing">Pricing</a></li>
        <li><a class="hover:underline" href="/learn">Learn</a></li>
      </ul>
    </div>
    <div>
      <div class="font-semibold">Company</div>
      <ul class="mt-2 space-y-1">
        <li><a class="hover:underline" href="/about">About</a></li>
        <li><a class="hover:underline" href="/careers">Careers</a></li>
        <li><a class="hover:underline" href="/press">Press</a></li>
      </ul>
    </div>
    <div>
      <div class="font-semibold">Legal</div>
      <ul class="mt-2 space-y-1">
        <li><a class="hover:underline" href="/terms">Terms</a></li>
        <li><a class="hover:underline" href="/privacy">Privacy</a></li>
        <li><a class="hover:underline" href="/contact">Contact</a></li>
      </ul>
    </div>
  </div>
  <div class="border-t py-4 text-center text-xs text-slate-500">© {{ year }} ArborVest. All rights reserved.</div>
</footer>
  `
})
export class FooterComponent { public year = new Date().getFullYear(); }
