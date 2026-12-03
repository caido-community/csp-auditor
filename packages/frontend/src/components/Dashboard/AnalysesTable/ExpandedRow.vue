<script setup lang="ts">
import type { AnalysisResult, PolicyFinding } from "shared";

import PolicyCard from "./PolicyCard.vue";
import VulnerabilityCard from "./VulnerabilityCard.vue";

import { useVulnerabilityModal } from "@/composables/useVulnerabilityModal";

const { analysis } = defineProps<{ analysis: AnalysisResult }>();
const { openModal } = useVulnerabilityModal();

const onFindingClick = (finding: PolicyFinding) => {
  openModal(finding, analysis);
};
</script>

<template>
  <div class="p-4 space-y-4">
    <div v-if="analysis.findings.length > 0">
      <h4 class="text-caption font-bold text-fg-default mb-2">
        Findings ({{ analysis.findings.length }})
      </h4>
      <div class="flex flex-col gap-2">
        <VulnerabilityCard
          v-for="finding in analysis.findings"
          :key="finding.id"
          :finding="finding"
          @click="onFindingClick(finding)"
        />
      </div>
    </div>

    <div v-if="analysis.policies.length > 0">
      <h4 class="text-caption font-bold text-fg-default mb-2">
        Policies ({{ analysis.policies.length }})
      </h4>
      <div class="flex flex-col gap-2">
        <PolicyCard
          v-for="policy in analysis.policies"
          :key="policy.id"
          :policy="policy"
        />
      </div>
    </div>
  </div>
</template>
