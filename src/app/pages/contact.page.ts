import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Contact Support</h1>
  <p class="mt-2 text-slate-600">Need help? Reach out to our support team via email or use the contact form.</p>

  <div class="mt-6 p-4 bg-white rounded-md shadow max-w-xl">
    <form>
      <label class="block text-sm">Name<input class="mt-1 w-full p-2 border rounded" placeholder="Full name" /></label>
      <label class="block text-sm mt-3">Email<input class="mt-1 w-full p-2 border rounded" placeholder="you@example.com" /></label>
      <label class="block text-sm mt-3">Message<textarea class="mt-1 w-full p-2 border rounded h-24" placeholder="Describe your issue"></textarea></label>
      <div class="mt-3"><button class="px-4 py-2 bg-[hsl(var(--color-primary))] text-white rounded">Send message</button></div>
    </form>
  </div>
</section>
  `
})
export class ContactPage {}
