<script setup lang="ts">
import {
  MessageSquare,
  Image as ImageIcon,
  Video,
  FolderOpen,
  Star,
  Upload,
  Zap,
  Shield,
} from "lucide-vue-next";

const FEATURES = [
  {
    icon: MessageSquare,
    title: "Chat AI Streaming",
    description:
      "Real-time streaming with token-by-token responses. Supports long contexts, multi-turn conversations, and per-project system prompts.",
    accent: "indigo",
    large: true,
  },
  {
    icon: ImageIcon,
    title: "Generate Image",
    description:
      "Choose aspect ratio, quality up to 4K, and best model for visual content.",
    accent: "violet",
  },
  {
    icon: Video,
    title: "Generate Video",
    description: "Generate video up to 30 seconds. Feature to Extend Video.",
    accent: "cyan",
  },
  {
    icon: FolderOpen,
    title: "Projects",
    description:
      "Manage conversations within projects. Custom per-project system prompts. Similar to Claude Projects.",
    accent: "emerald",
  },
  {
    icon: Star,
    title: "Smart Sidebar",
    description:
      "Pin, star, archive, rename, or delete conversation from sidebar.",
    accent: "amber",
    large: true,
  },
  {
    icon: Upload,
    title: "Upload File",
    description:
      "Upload images, PDFs, code, documents, audio, and videos to AI. Securely stored in MinIO.",
    accent: "rose",
  },
  {
    icon: Zap,
    title: "Multi-Provider",
    description:
      "Replace AI model anytime in a conversation. Each optimized for its task.",
    accent: "orange",
  },
  {
    icon: Shield,
    title: "Secure",
    description:
      "Data encrypted in database. API key stored encrypted. Self-hosted friendly.",
    accent: "teal",
  },
];

const ACCENT = {
  indigo: {
    icon: "bg-indigo-500/10 dark:bg-indigo-600/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    hover:
      "hover:border-indigo-400/30 dark:hover:border-indigo-500/20 hover:shadow-indigo-500/5 dark:hover:shadow-indigo-500/10",
    grad: "rgba(99,102,241,0.07)",
  },
  violet: {
    icon: "bg-violet-500/10 dark:bg-violet-600/15 text-violet-600 dark:text-violet-400 border-violet-500/20",
    hover:
      "hover:border-violet-400/30 dark:hover:border-violet-500/20 hover:shadow-violet-500/5 dark:hover:shadow-violet-500/10",
    grad: "rgba(139,92,246,0.07)",
  },
  cyan: {
    icon: "bg-cyan-500/10 dark:bg-cyan-600/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
    hover:
      "hover:border-cyan-400/30 dark:hover:border-cyan-500/20 hover:shadow-cyan-500/5 dark:hover:shadow-cyan-500/10",
    grad: "rgba(6,182,212,0.07)",
  },
  emerald: {
    icon: "bg-emerald-500/10 dark:bg-emerald-600/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    hover:
      "hover:border-emerald-400/30 dark:hover:border-emerald-500/20 hover:shadow-emerald-500/5 dark:hover:shadow-emerald-500/10",
    grad: "rgba(16,185,129,0.07)",
  },
  amber: {
    icon: "bg-amber-500/10 dark:bg-amber-600/15 text-amber-600 dark:text-amber-400 border-amber-500/20",
    hover:
      "hover:border-amber-400/30 dark:hover:border-amber-500/20 hover:shadow-amber-500/5 dark:hover:shadow-amber-500/10",
    grad: "rgba(245,158,11,0.07)",
  },
  rose: {
    icon: "bg-rose-500/10 dark:bg-rose-600/15 text-rose-600 dark:text-rose-400 border-rose-500/20",
    hover:
      "hover:border-rose-400/30 dark:hover:border-rose-500/20 hover:shadow-rose-500/5 dark:hover:shadow-rose-500/10",
    grad: "rgba(244,63,94,0.07)",
  },
  orange: {
    icon: "bg-orange-500/10 dark:bg-orange-600/15 text-orange-600 dark:text-orange-400 border-orange-500/20",
    hover:
      "hover:border-orange-400/30 dark:hover:border-orange-500/20 hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10",
    grad: "rgba(249,115,22,0.07)",
  },
  teal: {
    icon: "bg-teal-500/10 dark:bg-teal-600/15 text-teal-600 dark:text-teal-400 border-teal-500/20",
    hover:
      "hover:border-teal-400/30 dark:hover:border-teal-500/20 hover:shadow-teal-500/5 dark:hover:shadow-teal-500/10",
    grad: "rgba(20,184,166,0.07)",
  },
};
</script>

<template>
  <section id="features" class="relative py-24">
    <div
      class="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-neutral-200 dark:via-white/8 to-transparent"
    />

    <div class="mx-auto max-w-7xl px-6 lg:px-8">
      <div class="text-center mb-16">
        <p
          class="text-xs font-mono text-indigo-500 dark:text-indigo-400 tracking-widest uppercase mb-3"
        >
          Full Features
        </p>
        <h2
          class="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white"
        >
          Everything you need
        </h2>
        <p class="mt-4 text-neutral-500 dark:text-zinc-400 max-w-xl mx-auto">
          From project management to multi-modal AI generation in one workflow.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="feature in FEATURES"
          :key="feature.title"
          :class="
            cn(
              'group relative rounded-2xl border border-neutral-200 dark:border-white/[0.07]',
              'bg-white dark:bg-white/2.5 p-6',
              'transition-all duration-300 hover:shadow-xl hover:border-neutral-300 dark:hover:border-white/12 dark:hover:bg-white/4',
              ACCENT[feature.accent as keyof typeof ACCENT].hover,
              feature.large ? 'md:col-span-2' : '',
            )
          "
        >
          <div
            :class="
              cn(
                'inline-flex h-10 w-10 items-center justify-center rounded-xl border mb-4 transition-transform group-hover:scale-110',
                ACCENT[feature.accent as keyof typeof ACCENT].icon,
              )
            "
          >
            <component :is="feature.icon" class="h-5 w-5" />
          </div>
          <h3
            class="text-base font-semibold text-neutral-900 dark:text-white mb-1.5"
          >
            {{ feature.title }}
          </h3>
          <p
            class="text-sm text-neutral-500 dark:text-zinc-400 leading-relaxed"
          >
            {{ feature.description }}
          </p>

          <!-- Corner glow on hover -->
          <div
            class="pointer-events-none absolute top-0 right-0 h-24 w-24 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          >
            <div
              class="absolute top-0 right-0 h-24 w-24 rounded-bl-full"
              :style="{
                background: `radial-gradient(circle at top right, ${ACCENT[feature.accent as keyof typeof ACCENT].grad}, transparent 70%)`,
              }"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
