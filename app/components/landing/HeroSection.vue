<script setup lang="ts">
import {
  ArrowRight,
  Sparkles,
  MessageSquare,
  Image as ImageIcon,
  Video,
  Zap,
} from "lucide-vue-next";

const TYPING_WORDS = [
  "Claude Opus",
  "GPT-5",
  "Gemini 2.0",
  "Grok 4",
  "Deepseek V4",
];

const wordIndex = ref(0);
const displayed = ref("");
const deleting = ref(false);
let typingTimer: ReturnType<typeof setTimeout> | null = null;

function tick() {
  const word = TYPING_WORDS[wordIndex.value];
  if (!deleting.value && displayed.value.length < (word?.length || 0)) {
    displayed.value = word?.slice(0, displayed.value.length + 1) || "";
    typingTimer = setTimeout(tick, 80);
  } else if (
    !deleting.value &&
    displayed.value.length === (word?.length || 0)
  ) {
    typingTimer = setTimeout(() => {
      deleting.value = true;
      tick();
    }, 2000);
  } else if (deleting.value && displayed.value.length > 0) {
    displayed.value = displayed.value.slice(0, -1);
    typingTimer = setTimeout(tick, 45);
  } else {
    deleting.value = false;
    wordIndex.value = (wordIndex.value + 1) % TYPING_WORDS.length;
    typingTimer = setTimeout(tick, 45);
  }
}

const PREVIEW_MESSAGES = [
  { role: "user", text: "Create futuristic landscape images with AI" },
  {
    role: "assistant",
    text: "Tentu! Using Flux Pro to generate the best visual...",
    model: "Flux Pro",
  },
  { role: "user", text: "Create video 10 seconds from the image above" },
  {
    role: "assistant",
    text: "Processing with Kling 2.1 Master... 87%",
    model: "Kling 2.1",
    progress: 87,
  },
];

const visibleCount = ref(0);
let chatTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleNext(count: number) {
  if (count >= PREVIEW_MESSAGES.length) return;
  chatTimer = setTimeout(
    () => {
      visibleCount.value++;
      scheduleNext(visibleCount.value);
    },
    900 + count * 300,
  );
}

const AVATAR_LETTERS = ["A", "B", "C", "D", "E"];

onMounted(() => {
  tick();
  scheduleNext(0);
});
onUnmounted(() => {
  if (typingTimer) clearTimeout(typingTimer);
  if (chatTimer) clearTimeout(chatTimer);
});
</script>

<template>
  <section
    class="relative flex min-h-screen flex-col items-center justify-center px-6 pt-28 pb-20 lg:px-8"
  >
    <div class="mx-auto max-w-7xl w-full">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Left: Text -->
        <div class="flex flex-col items-start gap-6">
          <!-- Badge -->
          <UBadge
            variant="subtle"
            size="lg"
            class="rounded-full border border-indigo-500/25 bg-indigo-500/8 dark:bg-indigo-500/8 text-indigo-600 dark:text-indigo-300 px-4 py-1.5 gap-2"
          >
            <span class="relative flex h-2 w-2">
              <span
                class="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"
              />
              <span
                class="relative inline-flex h-2 w-2 rounded-full bg-indigo-500"
              />
            </span>
            All best AI models in one place
          </UBadge>

          <!-- Headline -->
          <h1
            class="text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight"
          >
            <span class="text-neutral-900 dark:text-white">Chat with</span>
            <br />
            <span class="relative">
              <span
                class="bg-linear-to-r from-indigo-500 via-violet-500 to-cyan-500 dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-400 bg-clip-text text-transparent"
                >{{ displayed }}</span
              >
              <span
                class="ml-0.5 inline-block w-0.5 h-[0.9em] bg-indigo-500 dark:bg-indigo-400 align-middle animate-blink"
              />
            </span>
            <br />
            <span
              class="text-neutral-500 dark:text-zinc-400 text-4xl lg:text-5xl xl:text-6xl font-normal"
            >
              now
            </span>
          </h1>

          <!-- Description -->
          <p
            class="text-lg text-neutral-500 dark:text-zinc-400 leading-relaxed max-w-lg"
          >
            One platform for all your AI needs — from intelligent conversations
            to high-quality image generation to cinematic video creation. Choose
            the best model for each task.
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-wrap gap-3 pt-2">
            <UButton
              to="/register"
              size="xl"
              class="h-12 px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow-xl shadow-indigo-600/30 hover:shadow-indigo-500/40 transition-all group"
            >
              Start free now
              <ArrowRight
                class="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </UButton>
            <UButton
              to="#demo"
              size="xl"
              variant="outline"
              color="neutral"
              class="h-12 px-6"
            >
              <MessageSquare class="mr-2 h-4 w-4" />
              View demo
            </UButton>
          </div>

          <!-- Social proof -->
          <div class="flex items-center gap-4 pt-2">
            <div class="flex -space-x-2">
              <div
                v-for="(letter, i) in AVATAR_LETTERS"
                :key="letter"
                class="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white dark:border-[#050508] text-xs font-medium text-white"
                :style="{
                  background: `hsl(${210 + i * 40}, 70%, 45%)`,
                  zIndex: 5 - i,
                }"
              >
                {{ letter }}
              </div>
            </div>
            <p class="text-sm text-neutral-500 dark:text-zinc-500">
              <span class="text-neutral-900 dark:text-white font-medium"
                >10,000+</span
              >
              active users
            </p>
          </div>
        </div>

        <!-- Right: Chat Preview -->
        <div class="flex justify-center lg:justify-end">
          <div
            class="w-full max-w-sm lg:max-w-md xl:max-w-lg animate-fade-in-up"
          >
            <div class="relative w-full max-w-md mx-auto">
              <!-- UCard wraps the chat window for auto dark/light bg -->
              <UCard
                :ui="{ body: 'p-0' }"
                class="overflow-hidden shadow-2xl shadow-black/20 dark:shadow-black/60 border border-neutral-200 dark:border-white/8 bg-neutral-50 dark:bg-[#0d0d14]"
              >
                <!-- Titlebar -->
                <div
                  class="flex items-center gap-1.5 px-4 py-3 border-b border-neutral-200 dark:border-white/6 bg-neutral-100/50 dark:bg-white/2"
                >
                  <div class="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                  <div class="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                  <div class="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                  <span
                    class="ml-2 text-xs text-neutral-400 dark:text-zinc-600 font-mono"
                    >Forge AI — New Conversation</span
                  >
                </div>

                <!-- Messages -->
                <div class="p-4 min-h-55">
                  <TransitionGroup name="msg" tag="div" class="space-y-3">
                    <div
                      v-for="(msg, i) in PREVIEW_MESSAGES.slice(
                        0,
                        visibleCount,
                      )"
                      :key="i"
                      :class="
                        cn(
                          'flex gap-2.5',
                          msg.role === 'user' ? 'justify-end' : 'justify-start',
                        )
                      "
                    >
                      <div
                        v-if="msg.role === 'assistant'"
                        class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 mt-0.5"
                      >
                        <Sparkles class="h-3 w-3 text-white" />
                      </div>
                      <div
                        :class="
                          cn(
                            'max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed',
                            msg.role === 'user'
                              ? 'bg-indigo-600/15 dark:bg-indigo-600/20 border border-indigo-500/20 text-indigo-900 dark:text-zinc-200 rounded-br-sm'
                              : 'bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/6 text-neutral-700 dark:text-zinc-300 rounded-bl-sm',
                          )
                        "
                      >
                        <div
                          v-if="msg.model"
                          class="text-[10px] text-indigo-500 dark:text-indigo-400 font-mono mb-1 flex items-center gap-1"
                        >
                          <Zap class="h-2.5 w-2.5" />{{ msg.model }}
                        </div>
                        {{ msg.text }}
                        <div v-if="msg.progress !== undefined" class="mt-2">
                          <UProgress
                            :value="msg.progress"
                            color="primary"
                            size="xs"
                            class="[--ui-primary:var(--color-indigo-500)]"
                          />
                          <span
                            class="text-[10px] text-neutral-400 dark:text-zinc-500 mt-0.5 block"
                            >{{ msg.progress }}% done</span
                          >
                        </div>
                      </div>
                    </div>
                  </TransitionGroup>

                  <div
                    v-if="visibleCount === PREVIEW_MESSAGES.length"
                    class="flex gap-2.5 mt-3"
                  >
                    <div
                      class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600"
                    >
                      <Sparkles class="h-3 w-3 text-white" />
                    </div>
                    <div
                      class="bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/6 rounded-2xl rounded-bl-sm px-3.5 py-3 flex gap-1"
                    >
                      <span
                        v-for="j in 3"
                        :key="j"
                        class="h-1.5 w-1.5 rounded-full bg-neutral-400 dark:bg-zinc-500 animate-bounce"
                        :style="{ animationDelay: `${(j - 1) * 150}ms` }"
                      />
                    </div>
                  </div>
                </div>

                <!-- Input bar -->
                <div class="px-4 pb-4">
                  <div
                    class="flex items-center gap-2 rounded-xl border border-neutral-200 dark:border-white/8 bg-neutral-100/50 dark:bg-white/3 px-3.5 py-2.5"
                  >
                    <span
                      class="text-xs text-neutral-400 dark:text-zinc-600 flex-1"
                      >Tanya apa saja...</span
                    >
                    <div class="flex items-center gap-1.5">
                      <div
                        class="h-5 w-5 rounded flex items-center justify-center bg-neutral-200 dark:bg-white/5"
                      >
                        <ImageIcon
                          class="h-3 w-3 text-neutral-400 dark:text-zinc-500"
                        />
                      </div>
                      <div
                        class="h-5 w-5 rounded flex items-center justify-center bg-neutral-200 dark:bg-white/5"
                      >
                        <Video
                          class="h-3 w-3 text-neutral-400 dark:text-zinc-500"
                        />
                      </div>
                      <div
                        class="h-6 w-6 rounded-lg flex items-center justify-center bg-indigo-600"
                      >
                        <ArrowRight class="h-3.5 w-3.5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </UCard>
              <div
                class="absolute -bottom-8 left-1/2 -translate-x-1/2 h-16 w-3/4 bg-indigo-600/15 dark:bg-indigo-600/20 blur-2xl rounded-full"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div
        class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
      >
        <span
          class="text-xs text-neutral-500 dark:text-zinc-500 tracking-widest uppercase"
          >Scroll</span
        >
        <div
          class="h-8 w-px bg-linear-to-b from-neutral-400 dark:from-zinc-500 to-transparent animate-pulse"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

.animate-blink {
  animation: blink 1s step-end infinite;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
}

@keyframes bounce {
  0%,
  80%,
  100% {
    transform: scale(0.6);
    opacity: 0.4;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.msg-enter-active {
  transition: all 0.5s ease;
}
.msg-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
</style>
