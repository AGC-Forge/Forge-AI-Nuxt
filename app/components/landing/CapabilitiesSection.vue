<script setup lang="ts">
import { FileText, Code2, Music, Archive, Image as ImageIcon, Video, FileType2, CheckCircle2 } from "lucide-vue-next";

const UPLOAD_TYPES = [
  { icon: ImageIcon, label: "Gambar", formats: "JPG, PNG, GIF, WebP, SVG", color: "text-violet-500 dark:text-violet-400" },
  { icon: Video, label: "Video", formats: "MP4, WebM, MOV", color: "text-cyan-500 dark:text-cyan-400" },
  { icon: Music, label: "Audio", formats: "MP3, WAV, OGG, M4A", color: "text-emerald-500 dark:text-emerald-400" },
  { icon: FileText, label: "Dokumen", formats: "PDF, DOCX, TXT, MD", color: "text-amber-500 dark:text-amber-400" },
  { icon: Code2, label: "Kode", formats: "JS, TS, PY, HTML, CSS, JSON", color: "text-indigo-500 dark:text-indigo-400" },
  { icon: Archive, label: "Arsip", formats: "ZIP, TAR, GZ", color: "text-rose-500 dark:text-rose-400" },
];

const CAPABILITIES = [
  "Analisis dokumen & PDF",
  "Review dan debug kode",
  "Terjemah multi bahasa",
  "Penulisan kreatif & teknis",
  "Riset & summarisasi",
  "Generate gambar dari teks",
  "Generate video dari teks",
  "Extend video yang ada",
  "Transcribe audio",
  "Analisis gambar & video",
  "Q&A dari file upload",
  "Multi-turn conversation",
];
</script>

<template>
  <section id="capabilities" class="relative py-24">
    <div class="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-neutral-200 dark:via-white/8 to-transparent" />

    <div class="mx-auto max-w-7xl px-6 lg:px-8">
      <div class="text-center mb-16">
        <p class="text-xs font-mono text-indigo-500 dark:text-indigo-400 tracking-widest uppercase mb-3">Capabilities</p>
        <h2 class="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white">Send anything, get anything</h2>
        <p class="mt-3 text-neutral-500 dark:text-zinc-400 max-w-xl mx-auto">
          Upload files in any format and let AI understand, analyze, and produce the output you need.
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-8">
        <!-- File types card -->
        <UCard :ui="{ body: 'p-6' }">
          <h3 class="text-sm font-medium text-neutral-700 dark:text-zinc-300 mb-5 flex items-center gap-2">
            <FileType2 class="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
            Supported file formats
          </h3>
          <div class="grid grid-cols-2 gap-3">
            <div
              v-for="type in UPLOAD_TYPES"
              :key="type.label"
              class="flex items-start gap-3 rounded-xl border border-neutral-200 dark:border-white/6 bg-neutral-50 dark:bg-white/2 p-3 transition-all hover:border-neutral-300 dark:hover:border-white/12 hover:bg-neutral-100 dark:hover:bg-white/4"
            >
              <component :is="type.icon" :class="cn('h-4 w-4 mt-0.5 shrink-0', type.color)" />
              <div>
                <p class="text-sm font-medium text-neutral-800 dark:text-white">{{ type.label }}</p>
                <p class="text-xs text-neutral-400 dark:text-zinc-600 mt-0.5">{{ type.formats }}</p>
              </div>
            </div>
          </div>
        </UCard>

        <!-- Capabilities card -->
        <UCard :ui="{ body: 'p-6' }">
          <h3 class="text-sm font-medium text-neutral-700 dark:text-zinc-300 mb-5 flex items-center gap-2">
            <CheckCircle2 class="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
            Supported capabilities
          </h3>
          <div class="grid grid-cols-1 gap-2.5">
            <div v-for="cap in CAPABILITIES" :key="cap" class="flex items-center gap-3">
              <div class="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
              <span class="text-sm text-neutral-500 dark:text-zinc-400">{{ cap }}</span>
            </div>
          </div>
        </UCard>
      </div>
    </div>
  </section>
</template>
