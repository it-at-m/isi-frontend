<template>
  <v-progress-linear
    id="verortung_geodaten_ladefortschritt"
    :model-value="ladefortschritt.prozent.value"
    :color="color"
    bg-color="white"
    bg-opacity="0.9"
    height="22"
    rounded
    class="elevation-2"
  >
    <span class="text-caption font-weight-medium">{{ text }}</span>
  </v-progress-linear>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Ladefortschritt } from "@/composables/Ladefortschritt";

interface Props {
  ladefortschritt: Ladefortschritt;
}

const props = defineProps<Props>();

const text = computed(() => {
  const { status, erledigteSchritte, anzahlSchritte } = props.ladefortschritt;
  switch (status.value) {
    case "abgeschlossen":
      return "Alle Geodaten wurden geladen";
    case "unvollstaendig":
      return "Geodaten geladen – nicht alle Daten verfügbar";
    default:
      return `Geodaten werden geladen … (${erledigteSchritte.value} von ${anzahlSchritte})`;
  }
});

const color = computed(() => {
  switch (props.ladefortschritt.status.value) {
    case "abgeschlossen":
      return "success";
    case "unvollstaendig":
      return "warning";
    default:
      return "primary";
  }
});
</script>
