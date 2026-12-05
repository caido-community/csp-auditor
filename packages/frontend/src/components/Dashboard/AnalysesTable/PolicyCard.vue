<script setup lang="ts">
import Badge from "primevue/badge";
import Button from "primevue/button";
import type { ParsedPolicy } from "shared";

import { useClipboard } from "@/composables/useClipboard";

const { policy } = defineProps<{ policy: ParsedPolicy }>();
const { copyToClipboard } = useClipboard();
</script>

<template>
  <div class="border border-line-subtle rounded p-3 bg-surface-raised">
    <div class="flex items-center justify-between mb-2">
      <span class="text-caption font-medium text-fg-default">{{
        policy.headerName
      }}</span>
      <div class="flex gap-2 items-center">
        <Button
          icon="fas fa-copy"
          size="small"
          severity="contrast"
          text
          @mousedown="copyToClipboard(policy.headerValue, 'Policy copied')"
        />
        <Badge
          v-if="policy.isReportOnly"
          value="Report Only"
          severity="info"
          class="text-caption"
        />
        <Badge
          v-if="policy.isDeprecated"
          value="Deprecated"
          severity="warning"
          class="text-caption"
        />
      </div>
    </div>
    <div class="bg-surface-subtle p-2 rounded">
      <code
        class="text-caption font-mono text-fg-default break-all whitespace-pre-wrap"
      >
        {{ policy.headerValue }}
      </code>
    </div>
  </div>
</template>
