import { Component } from '@angular/core';

@Component({
  selector: 'app-onboarding',
  standalone: true,
  template: `
<section class="max-w-2xl mx-auto">
  <h1 class="text-3xl font-serif font-bold">Welcome to ArborVest</h1>
  <p class="mt-2 text-slate-600">We'll guide you through a short setup to personalize your experience.</p>

  <div class="mt-6 p-4 bg-white rounded-md shadow">
    <h2 class="font-semibold">Step 1 — Region & Currency</h2>
    <p class="text-sm text-slate-500 mt-1">Choose your region and display currency.</p>

    <h2 class="font-semibold mt-4">Step 2 — Risk Profile</h2>
    <p class="text-sm text-slate-500 mt-1">Answer a few questions to get a recommended portfolio.</p>

    <h2 class="font-semibold mt-4">Step 3 — Funding</h2>
    <p class="text-sm text-slate-500 mt-1">Select demo wallet or link a bank to start funding.</p>

    <div class="mt-4"><button class="px-4 py-2 bg-[hsl(var(--color-primary))] text-white rounded">Start onboarding</button></div>
  </div>
</section>
  `
})
export class OnboardingPage {}
