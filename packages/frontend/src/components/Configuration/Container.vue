<script setup lang="ts">
import { storeToRefs } from "pinia";
import Button from "primevue/button";
import Card from "primevue/card";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import IconField from "primevue/iconfield";
import InputIcon from "primevue/inputicon";
import InputText from "primevue/inputtext";
import ToggleSwitch from "primevue/toggleswitch";
import type { ConfigurableCheckId, SeverityLevel } from "shared";
import { computed, ref } from "vue";

import { useSettingsService } from "@/services/settings";
import { getSeverityBadgeStyle } from "@/utils/severity";

const settingsService = useSettingsService();
const { checkSettings } = storeToRefs(settingsService);
const search = ref("");

type CheckRow = {
  id: string;
  name: string;
  description: string;
  category: string;
  severity: SeverityLevel;
  enabled: boolean;
};

const rows = computed((): CheckRow[] => {
  const items: CheckRow[] = [];
  for (const [id, check] of Object.entries(checkSettings.value)) {
    items.push({
      id,
      name: check.name,
      description: check.description,
      category: check.category,
      severity: check.severity,
      enabled: check.enabled,
    });
  }
  return items;
});

const filteredRows = computed(() => {
  if (search.value.trim() === "") return rows.value;
  const q = search.value.toLowerCase();
  return rows.value.filter(
    (row) =>
      row.name.toLowerCase().includes(q) ||
      row.id.toLowerCase().includes(q) ||
      row.description.toLowerCase().includes(q) ||
      row.category.toLowerCase().includes(q),
  );
});

const enabledCount = computed(
  () => rows.value.filter((row) => row.enabled).length,
);

const onToggle = (checkId: string, enabled: boolean) => {
  void settingsService.updateSingleCheck(
    checkId as ConfigurableCheckId,
    enabled,
  );
};

function r(data: unknown): CheckRow {
  return data as CheckRow;
}
</script>

<template>
  <div class="h-full flex flex-col min-h-0">
    <Card
      class="h-full"
      :pt="{
        root: { class: 'flex flex-col h-full' },
        body: { class: 'flex-1 p-0 flex flex-col min-h-0' },
        content: { class: 'flex-1 flex flex-col overflow-hidden min-h-0' },
      }"
    >
      <template #content>
        <div class="flex justify-between items-center p-4 gap-4">
          <div class="flex-1">
            <h3 class="text-heading font-bold">Scan Configuration</h3>
            <p class="text-caption text-fg-default">
              {{ enabledCount }}/{{ rows.length }} vulnerability checks enabled
            </p>
          </div>
          <IconField>
            <InputIcon class="fas fa-magnifying-glass" />
            <InputText
              v-model="search"
              placeholder="Search checks"
              class="w-full"
            />
          </IconField>
        </div>

        <div class="flex-1 min-h-0">
          <DataTable
            :value="filteredRows"
            scrollable
            striped-rows
            scroll-height="flex"
            size="small"
            removable-sort
            class="[&_th]:border-t-0!"
            data-key="id"
          >
            <Column field="name" sortable class="min-w-48">
              <template #header
                ><span class="text-caption">Name</span></template
              >
              <template #body="slotProps">
                <div>
                  <span class="text-caption font-medium">{{
                    r(slotProps.data).name
                  }}</span>
                  <span class="text-caption text-fg-subtle ml-2">{{
                    r(slotProps.data).id
                  }}</span>
                </div>
              </template>
            </Column>
            <Column field="description" class="min-w-56">
              <template #header
                ><span class="text-caption">Description</span></template
              >
              <template #body="slotProps">
                <span class="text-caption text-fg-muted">{{
                  r(slotProps.data).description
                }}</span>
              </template>
            </Column>
            <Column field="category" sortable class="w-40">
              <template #header
                ><span class="text-caption">Category</span></template
              >
              <template #body="slotProps">
                <span class="text-caption text-fg-muted">{{
                  r(slotProps.data).category
                }}</span>
              </template>
            </Column>
            <Column field="severity" sortable class="w-28">
              <template #header
                ><span class="text-caption">Severity</span></template
              >
              <template #body="slotProps">
                <span
                  class="inline-flex px-2 rounded text-caption font-mono border"
                  :class="getSeverityBadgeStyle(r(slotProps.data).severity)"
                >
                  {{ r(slotProps.data).severity }}
                </span>
              </template>
            </Column>
            <Column class="w-20 text-center">
              <template #header
                ><span class="text-caption">Enabled</span></template
              >
              <template #body="slotProps">
                <ToggleSwitch
                  :model-value="r(slotProps.data).enabled"
                  @update:model-value="onToggle(r(slotProps.data).id, $event)"
                />
              </template>
            </Column>

            <template #footer>
              <div class="flex items-center gap-2">
                <Button
                  label="Aggressive"
                  size="small"
                  severity="info"
                  outlined
                  @mousedown="settingsService.setAllChecks(true)"
                />
                <Button
                  label="Recommended"
                  size="small"
                  severity="info"
                  outlined
                  @mousedown="settingsService.setRecommendedMode()"
                />
                <Button
                  label="Light"
                  size="small"
                  severity="info"
                  outlined
                  @mousedown="settingsService.setLightMode()"
                />
                <Button
                  label="Disable All"
                  size="small"
                  severity="contrast"
                  outlined
                  @mousedown="settingsService.setAllChecks(false)"
                />
              </div>
            </template>

            <template #empty>
              <div class="text-center text-fg-subtle py-8 text-caption">
                No checks match your search
              </div>
            </template>
          </DataTable>
        </div>
      </template>
    </Card>
  </div>
</template>
