<script setup lang="ts">
import { BrainCircuit, Menu, X } from "lucide-vue-next";

const NAV_LINKS = [
  { label: "Fitur", href: "#features" },
  { label: "Model AI", href: "#providers" },
  { label: "Demo", href: "#demo" },
  { label: "Capabilities", href: "#capabilities" },
];

const scrolled = ref(false);
const mobileOpen = ref(false);

onMounted(() => {
  const handler = () => {
    scrolled.value = window.scrollY > 20;
  };
  window.addEventListener("scroll", handler, { passive: true });
  onUnmounted(() => window.removeEventListener("scroll", handler));
});
</script>

<template>
  <header
    :class="
      cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/90 dark:bg-[#050508]/80 backdrop-blur-xl border-b border-neutral-200 dark:border-white/6 shadow-sm dark:shadow-xl dark:shadow-black/20'
          : 'bg-transparent',
      )
    "
  >
    <nav class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
      <NuxtLink to="/" class="flex items-center gap-2.5 group">
        <div
          class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 shadow-lg shadow-indigo-600/30 transition-all group-hover:shadow-indigo-500/50 group-hover:scale-105"
        >
          <BrainCircuit class="h-4 w-4 text-white" />
        </div>
        <span
          class="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white"
        >
          Forge AI
        </span>
      </NuxtLink>

      <ul class="hidden md:flex items-center gap-1">
        <li v-for="link in NAV_LINKS" :key="link.href">
          <a
            :href="link.href"
            class="px-3.5 py-1.5 text-sm text-neutral-600 hover:text-neutral-900 dark:text-zinc-400 dark:hover:text-white rounded-md hover:bg-neutral-100 dark:hover:bg-white/5 transition-all"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <div class="hidden md:flex items-center gap-3">
        <UButton to="/login" variant="ghost" color="neutral" size="sm"
          >Login</UButton
        >
        <UButton
          to="/register"
          variant="solid"
          size="sm"
          class="bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/40 transition-all"
        >
          Register
        </UButton>
        <UColorModeButton />
      </div>

      <div class="md:hidden flex items-center gap-2">
        <UColorModeButton />
        <button
          class="p-2 rounded-lg text-neutral-600 hover:text-neutral-900 dark:text-zinc-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5 transition-all"
          aria-label="Toggle menu"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" class="h-5 w-5" />
          <Menu v-else class="h-5 w-5" />
        </button>
      </div>
    </nav>

    <div
      :class="
        cn(
          'md:hidden overflow-hidden transition-all duration-300 border-t border-neutral-200 dark:border-white/6',
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0',
        )
      "
    >
      <div
        class="bg-white/95 dark:bg-[#050508]/95 backdrop-blur-xl px-6 py-4 space-y-1"
      >
        <a
          v-for="link in NAV_LINKS"
          :key="link.href"
          :href="link.href"
          class="block px-3 py-2.5 text-sm text-neutral-600 hover:text-neutral-900 dark:text-zinc-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5 rounded-lg transition-all"
          @click="mobileOpen = false"
        >
          {{ link.label }}
        </a>
        <div
          class="flex gap-3 pt-3 border-t border-neutral-200 dark:border-white/5 mt-3"
        >
          <UButton
            to="/login"
            variant="outline"
            color="neutral"
            size="sm"
            class="flex-1"
            >Login</UButton
          >
          <UButton
            to="/register"
            size="sm"
            class="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white"
            >Register
          </UButton>
        </div>
      </div>
    </div>
  </header>
</template>
