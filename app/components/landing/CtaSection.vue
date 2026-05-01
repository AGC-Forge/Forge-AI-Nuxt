<script setup lang="ts">
import { ArrowRight, BrainCircuit } from "lucide-vue-next";

const TRUST_BADGES = [
  "✓ Free to try",
  "✓ No credit card required",
  "✓ 10+ provider AI",
  "✓ Self-hosted friendly",
];
</script>

<template>
  <section class="relative py-32 overflow-hidden">
    <div class="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-neutral-200 dark:via-white/8 to-transparent" />

    <div class="pointer-events-none absolute inset-0" aria-hidden>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-125 w-125 rounded-full bg-indigo-500/8 dark:bg-indigo-600/10 blur-[120px]" />
      <div class="absolute top-1/2 left-1/3 -translate-y-1/2 h-75 w-75 rounded-full bg-violet-500/6 dark:bg-violet-600/8 blur-[100px]" />
    </div>

    <div class="relative mx-auto max-w-4xl px-6 lg:px-8 text-center">
      <div class="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 shadow-2xl shadow-indigo-600/40 mb-8 mx-auto">
        <BrainCircuit class="h-8 w-8 text-white" />
      </div>

      <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-neutral-900 dark:text-white mb-6">
        Ready to use<br />
        <span class="bg-linear-to-r from-indigo-500 via-violet-500 to-cyan-500 dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
          Best AI model?
        </span>
      </h2>

      <p class="text-lg text-neutral-500 dark:text-zinc-400 max-w-xl mx-auto mb-10 leading-relaxed">
        Register now and explore more than 80 AI models — for chat, generate gambar, hingga video sinematik.
      </p>

      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <UButton
          to="/register"
          size="xl"
          class="h-13 px-8 text-base bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow-2xl shadow-indigo-600/30 hover:shadow-indigo-500/40 transition-all group"
        >
          Create a free account
          <ArrowRight class="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
        </UButton>
        <UButton
          to="/login"
          size="xl"
          variant="outline"
          color="neutral"
          class="h-13 px-8 text-base"
        >
          Already have an account? Login
        </UButton>
      </div>

      <div class="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-400 dark:text-zinc-500">
        <span v-for="badge in TRUST_BADGES" :key="badge">{{ badge }}</span>
      </div>
    </div>
  </section>
</template>
