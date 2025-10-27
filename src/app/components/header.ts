import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
<header class="bg-white/80 backdrop-blur sticky top-0 z-40 border-b">
  <div class="container mx-auto px-4 py-4 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <a routerLink="/" class="flex items-center gap-2 text-primary-600">
        <div class="w-10 h-10 bg-[hsl(var(--color-primary))] rounded-full flex items-center justify-center text-white font-bold">A</div>
        <span class="hidden sm:inline font-serif text-lg">ArborVest</span>
      </a>
    </div>

    <nav class="hidden md:flex items-center gap-6 text-sm text-slate-700">
      <a routerLink="/" class="hover:underline">Home</a>
      <a routerLink="/how-it-works" class="hover:underline">How it works</a>
      <a routerLink="/portfolios" class="hover:underline">Portfolios</a>
      <a routerLink="/learn" class="hover:underline">Learn</a>
      <a routerLink="/pricing" class="hover:underline">Pricing</a>
    </nav>

    <div class="flex items-center gap-3">
      <a routerLink="/auth" class="text-sm px-3 py-2">Log in</a>
      <a routerLink="/auth" class="inline-flex items-center px-4 py-2 bg-[hsl(var(--color-primary))] text-white rounded-md text-sm">Get started</a>
    </div>
  </div>
</header>
  `
})
export class HeaderComponent {}
