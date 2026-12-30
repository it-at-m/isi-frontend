<template>
  <v-select
    id="anlass_planung_dropdown"
    v-model="infrastruktureinrichtung.anlassPlanung"
    :items="anlassPlanungList"
    variant="underlined"
    item-value="key"
    item-title="value"
    :disabled="!props.isEditable"
    @update:model-value="formChanged"
  >
    <template #label> Anlass der Planung </template>
  </v-select>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type InfrastruktureinrichtungModel from "@/types/model/infrastruktureinrichtung/InfrastruktureinrichtungModel";
import { useSaveLeave } from "@/composables/SaveLeave";
import { useLookupStore } from "@/stores/LookupStore";
import { InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum } from "@/api/api-client/isi-backend";

interface Props {
  isEditable?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: false,
});

const infrastruktureinrichtung = defineModel<InfrastruktureinrichtungModel>({
  required: true,
});

const lookupStore = useLookupStore();
const { formChanged } = useSaveLeave();

const anlassPlanungList = computed(() =>
  infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
  InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Tagesheim
    ? lookupStore.anlassPlanungTagesheim
    : lookupStore.anlassPlanung,
);
</script>
