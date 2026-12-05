<script setup lang="ts">
import Button from "primevue/button";
import Tag from "primevue/tag";
import type { BypassRecord } from "shared";

import { useClipboard } from "@/composables/useClipboard";
import { getTechniqueColor } from "@/utils/technique";

const { record } = defineProps<{ record: BypassRecord }>();
const { copyToClipboard } = useClipboard();
</script>

<template>
  <div
    class="bg-surface-subtle rounded p-2.5 cursor-pointer transition-colors border border-transparent hover:border-line-strong"
    @click="copyToClipboard(record.code, 'Payload copied')"
  >
    <div class="flex items-center justify-between mb-1.5">
      <div class="flex items-center gap-2">
        <span class="text-caption font-mono text-fg-info">{{
          record.domain
        }}</span>
        <Tag
          :value="record.technique"
          :severity="getTechniqueColor(record.technique)"
          class="text-caption! px-1.5! py-0!"
        />
      </div>
      <Button
        icon="fas fa-copy"
        size="small"
        severity="contrast"
        text
        class="w-6! h-6!"
        @click.stop="copyToClipboard(record.code, 'Payload copied')"
      />
    </div>
    <div
      class="text-fg-success px-2 py-1 text-caption font-mono overflow-x-auto whitespace-nowrap"
    >
      {{ record.code }}
    </div>
  </div>
</template>
