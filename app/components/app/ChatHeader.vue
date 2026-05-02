<script lang="ts" setup>
import type { DropdownMenuItem, NavigationMenuItem } from '@nuxt/ui'

const open = ref(true)

const colorMode = useColorMode()
</script>

<template>
  <header class="flex h-12 shrink-0 items-center gap-2 border-neutral-200 dark:border-white/6 bg-white/90 dark:bg-[#050508]/80 px-3">
  <USidebar
      v-model:open="open"
      collapsible="icon"
      rail
      :ui="{
        container: 'h-full',
        inner: 'bg-elevated/25 divide-transparent',
        body: 'py-0'
      }"
    ></USidebar>
  </header>
</template>

<style scoped></style>
