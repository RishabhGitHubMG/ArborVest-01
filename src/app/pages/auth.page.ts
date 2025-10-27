import { Component } from '@angular/core';

@Component({
  selector: 'app-auth',
  standalone: true,
  template: `
<section class="max-w-md mx-auto">
  <h1 class="text-3xl font-serif font-bold">Create account / Log in</h1>
  <p class="mt-2 text-slate-600">Sign up quickly to start using ArborVest.</p>

  <div class="mt-6 p-4 bg-white rounded-md shadow">
    <form>
      <label class="block text-sm">Email<input class="mt-1 w-full p-2 border rounded" placeholder="you@example.com" /></label>
      <label class="block text-sm mt-3">Password<input type="password" class="mt-1 w-full p-2 border rounded" placeholder="Choose a password" /></label>
      <div class="mt-4 flex gap-2">
        <button class="px-4 py-2 bg-[hsl(var(--color-primary))] text-white rounded">Create account</button>
        <button class="px-4 py-2 border rounded">Log in</button>
      </div>
    </form>
  </div>
</section>
  `
})
export class AuthPage {}
