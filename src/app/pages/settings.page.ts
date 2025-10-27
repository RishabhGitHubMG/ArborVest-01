import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Settings</h1>
  <p class="mt-2 text-slate-600">Manage your profile, security, and preferences.</p>

  <div class="mt-6 p-4 bg-white rounded-md shadow max-w-2xl">
    <h2 class="font-semibold">Profile</h2>
    <div class="mt-2 text-sm text-slate-500">Name, email, region, and preferred currency.</div>

    <h2 class="font-semibold mt-6">Security</h2>
    <div class="mt-2 text-sm text-slate-500">Change password and enable two-factor authentication.</div>

    <h2 class="font-semibold mt-6">Notifications</h2>
    <div class="mt-2 text-sm text-slate-500">Manage email and in-app notification preferences.</div>
  </div>
</section>
  `
})
export class SettingsPage {}
