<script setup lang="ts">
import { BrainCircuit } from "lucide-vue-next";

const FOOTER_LINKS = [
  {
    group: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Provider AI", href: "#providers" },
      { label: "Demo", href: "#demo" },
    ],
  },
  {
    group: "Account",
    links: [
      { label: "Register", href: "/register" },
      { label: "Login", href: "/login" },
    ],
  },
  {
    group: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

const year = new Date().getFullYear();
</script>

<template>
  <footer class="relative border-t border-neutral-200 dark:border-white/6">
    <div class="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div class="grid grid-cols-2 gap-8 lg:grid-cols-4">
        <!-- Brand -->
        <div class="col-span-2 lg:col-span-1">
          <NuxtLink to="/" class="flex items-center gap-2.5 group w-fit">
            <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 shadow-lg shadow-indigo-600/30">
              <BrainCircuit class="h-4 w-4 text-white" />
            </div>
            <span class="text-base font-semibold text-neutral-900 dark:text-white">Forge AI</span>
          </NuxtLink>
          <p class="mt-3 text-sm text-neutral-500 dark:text-zinc-500 max-w-xs leading-relaxed">
            Platform AI all-in-one for chat, generate images, and video with the best AI model available.
          </p>
        </div>

        <!-- Links -->
        <div v-for="group in FOOTER_LINKS" :key="group.group">
          <p class="text-xs font-semibold text-neutral-500 dark:text-zinc-400 tracking-wider uppercase mb-4">{{ group.group }}</p>
          <ul class="space-y-2.5">
            <li v-for="link in group.links" :key="link.label">
              <NuxtLink
                :to="link.href"
                class="text-sm text-neutral-400 hover:text-neutral-700 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom bar -->
      <USeparator class="mt-10 mb-8" />
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-xs text-neutral-400 dark:text-zinc-600">© {{ year }} Forge AI. All rights reserved.</p>
        <div class="flex items-center gap-1 text-xs text-neutral-400 dark:text-zinc-600">
          <span>Powered by</span>
          <span class="text-indigo-500 dark:text-indigo-400 font-medium">Puter.js</span>
          <span>·</span>
          <span class="text-indigo-500 dark:text-indigo-400 font-medium">10+ AI Providers</span>
        </div>
      </div>
    </div>
  </footer>
</template>
