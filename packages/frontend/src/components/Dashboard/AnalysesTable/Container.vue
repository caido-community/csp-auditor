<script setup lang="ts">
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import type { AnalysisResult } from "shared";
import { computed, ref } from "vue";

import ExpandedRow from "./ExpandedRow.vue";

import { extractHostAndPath, formatDate } from "@/utils/formatting";

const { analyses } = defineProps<{ analyses: AnalysisResult[] }>();
const expandedRows = ref<Record<string, boolean>>({});

type TableRow = AnalysisResult & {
  host: string;
  path: string;
  findingsCount: number;
  policiesCount: number;
};

const rows = computed((): TableRow[] =>
  analyses.map((a) => {
    const { host, path } = extractHostAndPath(a);
    return {
      ...a,
      host,
      path,
      findingsCount: a.findings.length,
      policiesCount: a.policies.length,
    };
  }),
);

function r(data: unknown): TableRow {
  return data as TableRow;
}
</script>

<template>
  <DataTable
    v-model:expanded-rows="expandedRows"
    :value="rows"
    scrollable
    striped-rows
    scroll-height="flex"
    size="small"
    paginator
    :rows="50"
    :rows-per-page-options="[25, 50, 100]"
    expandable-rows
    removable-sort
    data-key="requestId"
    table-style="table-layout: fixed; width: 100%"
    class="h-full [&_th]:border-t-0!"
  >
    <Column :expander="true" class="w-3/100" />
    <Column field="requestId" sortable class="w-7/100">
      <template #header><span class="text-caption">ID</span></template>
      <template #body="slotProps">
        <span class="text-caption text-fg-muted">{{
          r(slotProps.data).requestId
        }}</span>
      </template>
    </Column>
    <Column field="analyzedAt" sortable class="w-3/20">
      <template #header><span class="text-caption">Timestamp</span></template>
      <template #body="slotProps">
        <span class="text-caption text-fg-muted">{{
          formatDate(r(slotProps.data).analyzedAt)
        }}</span>
      </template>
    </Column>
    <Column field="host" sortable class="w-9/50">
      <template #header><span class="text-caption">Host</span></template>
      <template #body="slotProps">
        <span class="text-caption font-medium text-fg-default block truncate">{{
          r(slotProps.data).host
        }}</span>
      </template>
    </Column>
    <Column field="path" sortable class="w-37/100">
      <template #header><span class="text-caption">Path</span></template>
      <template #body="slotProps">
        <span class="text-caption text-fg-muted block truncate">{{
          r(slotProps.data).path
        }}</span>
      </template>
    </Column>
    <Column field="findingsCount" sortable class="w-1/10">
      <template #header><span class="text-caption">Findings</span></template>
      <template #body="slotProps">
        <span class="text-caption font-medium">{{
          r(slotProps.data).findingsCount
        }}</span>
      </template>
    </Column>
    <Column field="policiesCount" sortable class="w-1/10">
      <template #header><span class="text-caption">Policies</span></template>
      <template #body="slotProps">
        <span class="text-caption font-medium">{{
          r(slotProps.data).policiesCount
        }}</span>
      </template>
    </Column>

    <template #expansion="slotProps">
      <ExpandedRow :analysis="r(slotProps.data)" />
    </template>

    <template #empty>
      <div class="text-center text-fg-subtle py-8 text-caption">
        No analyses found
      </div>
    </template>
  </DataTable>
</template>
