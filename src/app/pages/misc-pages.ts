import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">FAQ</h1>
  <p class="mt-2 text-slate-600">Common questions and answers.</p>
</section>
  `
})
export class FaqPage {}

@Component({
  selector: 'app-careers',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Careers</h1>
  <p class="mt-2 text-slate-600">Join our team.</p>
</section>
  `
})
export class CareersPage {}

@Component({
  selector: 'app-blog',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Blog</h1>
  <p class="mt-2 text-slate-600">Latest articles and insights.</p>
</section>
  `
})
export class BlogPage {}

@Component({
  selector: 'app-terms',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Terms</h1>
  <p class="mt-2 text-slate-600">Terms of service and usage policies.</p>
</section>
  `
})
export class TermsPage {}

@Component({
  selector: 'app-privacy',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Privacy</h1>
  <p class="mt-2 text-slate-600">Privacy policy summary.</p>
</section>
  `
})
export class PrivacyPage {}
