import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  standalone: true,
  template: `
<section class="text-center py-20">
  <h1 class="text-4xl font-serif font-bold">Page not found</h1>
  <p class="mt-3 text-slate-600">We couldn't find the page you're looking for. Try returning home or contact support if the issue persists.</p>
  <div class="mt-6"><a href="/" class="px-4 py-2 bg-[hsl(var(--color-primary))] text-white rounded">Return home</a></div>
</section>
  `
})
export class NotFoundPage {}
