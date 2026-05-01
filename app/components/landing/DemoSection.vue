<script setup lang="ts">
import {
  MessageSquare,
  Image as ImageIcon,
  Video,
  Sparkles,
  Send,
  Ratio,
  Timer,
  Sliders,
  ChevronRight,
} from "lucide-vue-next";

type DemoTab = "text" | "image" | "video";
const activeTab = ref<DemoTab>("text");

const DEMO_TABS = [
  { id: "text" as DemoTab, label: "Chat AI", icon: MessageSquare },
  { id: "image" as DemoTab, label: "Generate Image", icon: ImageIcon },
  { id: "video" as DemoTab, label: "Generate Video", icon: Video },
];

const TEXT_BULLETS = [
  "Self-Attention Mechanism — setiap token melihat seluruh konteks",
  "Multi-Head Attention — beberapa head belajar aspek berbeda",
  "Feed-Forward Network — transformasi per posisi",
  "Positional Encoding — informasi urutan token",
];

const aspect = ref("16:9");
const quality = ref("2K");
const duration = ref(10);
const resolution = ref("1080p");

const imageHeight = computed(() => {
  if (aspect.value === "9:16") return "h-48";
  if (aspect.value === "1:1") return "h-40";
  return "h-36";
});
</script>

<template>
  <section id="demo" class="relative py-24">
    <div
      class="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-neutral-200 dark:via-white/8 to-transparent"
    />

    <div class="mx-auto max-w-7xl px-6 lg:px-8">
      <div class="text-center mb-12">
        <p
          class="text-xs font-mono text-indigo-500 dark:text-indigo-400 tracking-widest uppercase mb-3"
        >
          Demo Interactive
        </p>
        <h2
          class="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white"
        >
          See it in action
        </h2>
        <p class="mt-3 text-neutral-500 dark:text-zinc-400 max-w-lg mx-auto">
          Same interface for all output types — change mode with one click.
        </p>
      </div>

      <div class="max-w-xl mx-auto">
        <!-- Tabs -->
        <div
          class="flex rounded-xl border border-neutral-200 dark:border-white/[0.07] bg-neutral-100/50 dark:bg-white/2.5 p-1 gap-1 mb-6"
        >
          <button
            v-for="tab in DEMO_TABS"
            :key="tab.id"
            :class="
              cn(
                'flex-1 flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-all',
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                  : 'text-neutral-500 dark:text-zinc-500 hover:text-neutral-800 dark:hover:text-zinc-300 hover:bg-white dark:hover:bg-white/5',
              )
            "
            @click="activeTab = tab.id"
          >
            <component :is="tab.icon" class="h-4 w-4" />
            <span class="hidden sm:inline">{{ tab.label }}</span>
          </button>
        </div>

        <!-- Demo card (UCard for auto dark/light) -->
        <UCard
          :ui="{ body: 'p-5' }"
          class="shadow-2xl shadow-black/10 dark:shadow-black/40 border border-neutral-200 dark:border-white/8 bg-white dark:bg-[#0c0c14]"
        >
          <!-- Text Demo -->
          <div v-if="activeTab === 'text'" class="space-y-3">
            <div
              class="flex items-center justify-between rounded-xl border border-neutral-200 dark:border-white/[0.07] bg-neutral-50 dark:bg-white/3 px-4 py-2.5"
            >
              <div class="flex items-center gap-2">
                <Sparkles
                  class="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400"
                />
                <span
                  class="text-xs text-neutral-700 dark:text-zinc-300 font-medium"
                  >Claude Opus 4</span
                >
              </div>
              <UBadge variant="subtle" color="neutral" size="xs"
                >Anthropic</UBadge
              >
            </div>
            <div class="space-y-3 min-h-50">
              <div class="flex justify-end">
                <div
                  class="max-w-[80%] rounded-2xl rounded-br-sm bg-indigo-500/10 dark:bg-indigo-600/20 border border-indigo-400/20 dark:border-indigo-500/20 px-4 py-2.5 text-sm text-indigo-900 dark:text-zinc-200"
                >
                  Explain how transformer architecture works in deep learning
                </div>
              </div>
              <div class="flex gap-2.5">
                <div
                  class="h-6 w-6 shrink-0 rounded-full bg-indigo-600 flex items-center justify-center mt-0.5"
                >
                  <Sparkles class="h-3 w-3 text-white" />
                </div>
                <div
                  class="max-w-[85%] rounded-2xl rounded-bl-sm bg-neutral-100 dark:bg-white/4 border border-neutral-200 dark:border-white/[0.07] px-4 py-3 text-sm text-neutral-700 dark:text-zinc-300 leading-relaxed"
                >
                  <p>
                    Transformer is a revolutionary neural network architecture,
                    introduced in the paper "Attention Is All You Need" (2017).
                  </p>
                  <p class="mt-2">Main components:</p>
                  <ul class="mt-1.5 space-y-1 ml-3">
                    <li
                      v-for="item in TEXT_BULLETS"
                      :key="item"
                      class="flex gap-1.5 text-xs text-neutral-500 dark:text-zinc-400"
                    >
                      <ChevronRight
                        class="h-3 w-3 text-indigo-500 dark:text-indigo-400 mt-0.5 shrink-0"
                      />
                      {{ item }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div
              class="flex items-center gap-2 rounded-xl border border-neutral-200 dark:border-white/8 bg-neutral-50 dark:bg-white/3 px-3.5 py-2.5"
            >
              <span class="flex-1 text-sm text-neutral-400 dark:text-zinc-600"
                >Tanya apa saja...</span
              >
              <div
                class="h-7 w-7 rounded-lg bg-indigo-600 flex items-center justify-center"
              >
                <Send class="h-3.5 w-3.5 text-white" />
              </div>
            </div>
          </div>

          <!-- Image Demo -->
          <div v-if="activeTab === 'image'" class="space-y-3">
            <div class="grid grid-cols-3 gap-2">
              <div
                class="col-span-1 rounded-xl border border-neutral-200 dark:border-white/[0.07] bg-neutral-50 dark:bg-white/3 px-3 py-2 text-center"
              >
                <p class="text-[10px] text-neutral-400 dark:text-zinc-600 mb-1">
                  Provider
                </p>
                <p
                  class="text-xs font-medium text-violet-600 dark:text-violet-300"
                >
                  Qwen Image
                </p>
              </div>
              <div
                class="col-span-1 rounded-xl border border-neutral-200 dark:border-white/[0.07] bg-neutral-50 dark:bg-white/3 px-2 py-2"
              >
                <p
                  class="text-[10px] text-neutral-400 dark:text-zinc-600 mb-1 flex items-center gap-1"
                >
                  <Ratio class="h-2.5 w-2.5" /> Rasio
                </p>
                <div class="flex gap-1 flex-wrap">
                  <button
                    v-for="r in ['1:1', '16:9', '9:16']"
                    :key="r"
                    :class="
                      cn(
                        'text-[10px] px-1.5 py-0.5 rounded transition-all',
                        aspect === r
                          ? 'bg-violet-600 text-white'
                          : 'text-neutral-400 dark:text-zinc-500 hover:text-neutral-700 dark:hover:text-white',
                      )
                    "
                    @click="aspect = r"
                  >
                    {{ r }}
                  </button>
                </div>
              </div>
              <div
                class="col-span-1 rounded-xl border border-neutral-200 dark:border-white/[0.07] bg-neutral-50 dark:bg-white/3 px-2 py-2"
              >
                <p
                  class="text-[10px] text-neutral-400 dark:text-zinc-600 mb-1 flex items-center gap-1"
                >
                  <Sliders class="h-2.5 w-2.5" /> Quality
                </p>
                <div class="flex gap-1 flex-wrap">
                  <button
                    v-for="q in ['1K', '2K', '4K']"
                    :key="q"
                    :class="
                      cn(
                        'text-[10px] px-1.5 py-0.5 rounded transition-all',
                        quality === q
                          ? 'bg-violet-600 text-white'
                          : 'text-neutral-400 dark:text-zinc-500 hover:text-neutral-700 dark:hover:text-white',
                      )
                    "
                    @click="quality = q"
                  >
                    {{ q }}
                  </button>
                </div>
              </div>
            </div>
            <div
              class="rounded-xl border border-neutral-200 dark:border-white/[0.07] bg-neutral-50 dark:bg-white/3 px-4 py-3"
            >
              <p class="text-xs text-neutral-400 dark:text-zinc-500 mb-1">
                Prompt
              </p>
              <p class="text-sm text-neutral-700 dark:text-zinc-300">
                Futuristic cityscape at dusk, neon reflections on wet streets,
                cinematic lighting, ultra-detailed
              </p>
            </div>
            <div
              :class="
                cn(
                  'relative rounded-xl border border-neutral-200 dark:border-white/[0.07] overflow-hidden bg-linear-to-br from-violet-100 dark:from-violet-900/20 to-indigo-100 dark:to-indigo-900/20 flex items-center justify-center',
                  imageHeight,
                )
              "
            >
              <div
                class="absolute inset-0 animate-shimmer"
                style="
                  background: linear-gradient(
                    45deg,
                    transparent 25%,
                    rgba(139, 92, 246, 0.05) 50%,
                    transparent 75%
                  );
                  background-size: 200% 200%;
                "
              />
              <div class="relative flex flex-col items-center gap-2">
                <div
                  class="h-10 w-10 rounded-full border-2 border-violet-400/30 dark:border-violet-500/30 border-t-violet-500 animate-spin"
                />
                <span class="text-xs text-neutral-500 dark:text-zinc-500"
                  >Generating {{ quality }} · {{ aspect }}...</span
                >
              </div>
            </div>
            <button
              class="w-full h-10 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-all flex items-center justify-center gap-2"
            >
              <Sparkles class="h-4 w-4" />
              Generate Image
            </button>
          </div>

          <!-- Video Demo -->
          <div v-if="activeTab === 'video'" class="space-y-3">
            <div class="grid grid-cols-2 gap-2">
              <div
                class="rounded-xl border border-neutral-200 dark:border-white/[0.07] bg-neutral-50 dark:bg-white/3 px-3 py-2"
              >
                <p
                  class="text-[10px] text-neutral-400 dark:text-zinc-600 mb-1 flex items-center gap-1"
                >
                  <Timer class="h-2.5 w-2.5" /> Duration
                </p>
                <div class="flex gap-1">
                  <button
                    v-for="d in [5, 10, 15, 30]"
                    :key="d"
                    :class="
                      cn(
                        'text-[10px] px-1.5 py-0.5 rounded transition-all',
                        duration === d
                          ? 'bg-cyan-600 text-white'
                          : 'text-neutral-400 dark:text-zinc-500 hover:text-neutral-700 dark:hover:text-white',
                      )
                    "
                    @click="duration = d"
                  >
                    {{ d }}s
                  </button>
                </div>
              </div>
              <div
                class="rounded-xl border border-neutral-200 dark:border-white/[0.07] bg-neutral-50 dark:bg-white/3 px-3 py-2"
              >
                <p class="text-[10px] text-neutral-400 dark:text-zinc-600 mb-1">
                  Resolution
                </p>
                <div class="flex gap-1">
                  <button
                    v-for="r in ['720p', '1080p', '4K']"
                    :key="r"
                    :class="
                      cn(
                        'text-[10px] px-1.5 py-0.5 rounded transition-all',
                        resolution === r
                          ? 'bg-cyan-600 text-white'
                          : 'text-neutral-400 dark:text-zinc-500 hover:text-neutral-700 dark:hover:text-white',
                      )
                    "
                    @click="resolution = r"
                  >
                    {{ r }}
                  </button>
                </div>
              </div>
            </div>
            <UBadge
              variant="subtle"
              size="md"
              class="w-full justify-between rounded-xl border border-cyan-400/20 dark:border-cyan-500/20 bg-cyan-50 dark:bg-cyan-500/5 px-4 py-2"
            >
              <span class="text-xs text-cyan-700 dark:text-cyan-300 font-medium"
                >Kling 2.1 Master</span
              >
              <span class="text-[10px] text-neutral-400 dark:text-zinc-600"
                >{{ duration }}s · {{ resolution }}</span
              >
            </UBadge>
            <div
              class="rounded-xl border border-neutral-200 dark:border-white/[0.07] bg-neutral-50 dark:bg-white/3 px-4 py-3"
            >
              <p class="text-xs text-neutral-400 dark:text-zinc-500 mb-1">
                Prompt
              </p>
              <p class="text-sm text-neutral-700 dark:text-zinc-300">
                A lone astronaut walks across the surface of Mars, cinematic
                slow-motion, dust particles in sunlight
              </p>
            </div>
            <div
              class="rounded-xl border border-neutral-200 dark:border-white/[0.07] bg-neutral-50 dark:bg-white/3 px-4 py-3 space-y-2"
            >
              <div class="flex justify-between text-xs">
                <span class="text-neutral-500 dark:text-zinc-400"
                  >Generating video...</span
                >
                <span class="text-cyan-600 dark:text-cyan-400 font-mono"
                  >63%</span
                >
              </div>
              <UProgress
                :value="63"
                size="xs"
                class="[--ui-primary:var(--color-cyan-500)]"
              />
              <p class="text-[10px] text-neutral-400 dark:text-zinc-600">
                Estimated completion ~45 seconds · Extend Video available after
                completion
              </p>
            </div>
            <div
              class="flex items-center gap-2 rounded-xl border border-amber-400/15 dark:border-amber-500/15 bg-amber-50 dark:bg-amber-500/5 px-3 py-2"
            >
              <Video
                class="h-3.5 w-3.5 text-amber-500 dark:text-amber-400 shrink-0"
              />
              <p class="text-xs text-neutral-500 dark:text-zinc-500">
                Feature
                <span class="text-amber-600 dark:text-amber-300 font-medium"
                  >Extend Video</span
                >
                — extend video after generate
              </p>
            </div>
          </div>
        </UCard>
      </div>
    </div>
  </section>
</template>
