<script setup lang="ts">
import type { AnalysisSummary } from "shared";

const { summary } = defineProps<{ summary: AnalysisSummary }>();
</script>

<template>
  <div class="flex items-center justify-between text-caption">
    <div class="flex items-center gap-1">
      <span class="font-bold text-fg-info">{{ summary.totalAnalyses }}</span>
      <span class="text-fg-muted">analyses</span>
    </div>
    <div class="flex items-center gap-1">
      <span class="font-bold text-fg-default">{{ summary.totalFindings }}</span>
      <span class="text-fg-muted">findings</span>
    </div>
    <div class="flex items-center gap-1">
      <span class="font-bold text-fg-danger">{{
        summary.severityCounts.high
      }}</span>
      <span class="text-fg-muted">high</span>
    </div>
    <div class="flex items-center gap-1">
      <span class="font-bold text-fg-warn">{{
        summary.severityCounts.medium
      }}</span>
      <span class="text-fg-muted">medium</span>
    </div>
    <div class="flex items-center gap-1">
      <span class="font-bold text-fg-info">{{
        summary.severityCounts.low
      }}</span>
      <span class="text-fg-muted">low</span>
    </div>
  </div>
</template>
