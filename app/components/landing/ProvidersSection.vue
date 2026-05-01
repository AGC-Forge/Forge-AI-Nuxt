<script setup lang="ts">
const PROVIDERS = [
  { name: "Anthropic", color: "#D97706", models: 12, specialty: "Text & Reasoning" },
  { name: "OpenAI", color: "#10B981", models: 28, specialty: "Text & Code" },
  { name: "Google", color: "#3B82F6", models: 8, specialty: "Multimodal" },
  { name: "xAI / Grok", color: "#8B5CF6", models: 4, specialty: "Real-time Info" },
  { name: "Deepseek", color: "#06B6D4", models: 7, specialty: "Reasoning" },
  { name: "Bytedance", color: "#F59E0B", models: 2, specialty: "Video" },
  { name: "Kling", color: "#EC4899", models: 6, specialty: "Video" },
  { name: "Qwen", color: "#6366F1", models: 14, specialty: "Text & Image" },
  { name: "Wan AI", color: "#14B8A6", models: 4, specialty: "Video" },
  { name: "Pixverse", color: "#F97316", models: 1, specialty: "Multimodal" },
];

const row1 = [...PROVIDERS, ...PROVIDERS];
const row2 = [...PROVIDERS.slice().reverse(), ...PROVIDERS.slice().reverse()];

const STATS = [
  { value: "10+", label: "Provider" },
  { value: "80+", label: "Model AI" },
  { value: "3", label: "Jenis Output" },
];
</script>

<template>
  <section id="providers" class="relative py-20 overflow-hidden">
    <div class="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-neutral-300 dark:via-white/10 to-transparent" />

    <div class="mx-auto max-w-7xl px-6 lg:px-8">
      <div class="text-center mb-12">
        <p class="text-xs font-mono text-indigo-500 dark:text-indigo-400 tracking-widest uppercase mb-3">Provider AI</p>
        <h2 class="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white">10 Provider, 80+ Model</h2>
        <p class="mt-3 text-neutral-500 dark:text-zinc-400 max-w-xl mx-auto">
          From powerful text models to video and image generators — all available without switching apps.
        </p>
      </div>

      <!-- Stat cards using UCard -->
      <div class="grid grid-cols-3 gap-4 mb-12 max-w-lg mx-auto">
        <UCard
          v-for="stat in STATS"
          :key="stat.label"
          :ui="{ body: 'py-4 px-2 text-center' }"
        >
          <p class="text-2xl font-bold bg-linear-to-r from-indigo-500 to-violet-500 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
            {{ stat.value }}
          </p>
          <p class="text-xs text-neutral-500 dark:text-zinc-500 mt-0.5">{{ stat.label }}</p>
        </UCard>
      </div>

      <!-- Row 1: left to right -->
      <div class="relative overflow-hidden -mx-6 lg:-mx-8">
        <div class="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-white dark:from-[#050508] to-transparent z-10" />
        <div class="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-white dark:from-[#050508] to-transparent z-10" />
        <div class="flex gap-3 w-max px-6" style="animation: marquee 30s linear infinite;">
          <div
            v-for="(provider, i) in row1"
            :key="`${provider.name}-${i}`"
            class="group flex shrink-0 items-center gap-3 rounded-xl border border-neutral-200 dark:border-white/[0.07] bg-neutral-50 dark:bg-white/3 px-4 py-3 transition-all hover:border-neutral-300 dark:hover:border-white/15 hover:bg-neutral-100 dark:hover:bg-white/6"
          >
            <div
              class="h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0"
              :style="{ backgroundColor: provider.color + '20', border: `1px solid ${provider.color}35` }"
            >
              <span :style="{ color: provider.color }">{{ provider.name.slice(0, 2).toUpperCase() }}</span>
            </div>
            <div>
              <p class="text-sm font-medium text-neutral-900 dark:text-white whitespace-nowrap">{{ provider.name }}</p>
              <p class="text-xs text-neutral-400 dark:text-zinc-500 whitespace-nowrap">{{ provider.models }} model · {{ provider.specialty }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Row 2: right to left -->
      <div class="relative overflow-hidden -mx-6 lg:-mx-8 mt-3">
        <div class="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-white dark:from-[#050508] to-transparent z-10" />
        <div class="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-white dark:from-[#050508] to-transparent z-10" />
        <div class="flex gap-3 w-max px-6 animate-marquee-reverse">
          <div
            v-for="(provider, i) in row2"
            :key="`${provider.name}-r-${i}`"
            class="group flex shrink-0 items-center gap-3 rounded-xl border border-neutral-200 dark:border-white/[0.07] bg-neutral-50 dark:bg-white/3 px-4 py-3 transition-all hover:border-neutral-300 dark:hover:border-white/15 hover:bg-neutral-100 dark:hover:bg-white/6"
          >
            <div
              class="h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0"
              :style="{ backgroundColor: provider.color + '20', border: `1px solid ${provider.color}35` }"
            >
              <span :style="{ color: provider.color }">{{ provider.name.slice(0, 2).toUpperCase() }}</span>
            </div>
            <div>
              <p class="text-sm font-medium text-neutral-900 dark:text-white whitespace-nowrap">{{ provider.name }}</p>
              <p class="text-xs text-neutral-400 dark:text-zinc-500 whitespace-nowrap">{{ provider.models }} model · {{ provider.specialty }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
