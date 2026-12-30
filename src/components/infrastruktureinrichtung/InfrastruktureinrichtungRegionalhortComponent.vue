<template>
  <v-checkbox
    id="regionalhort_checkbox"
    ref="regionalhortCheckbox"
    v-model="infrastruktureinrichtung.regionalhort"
    :disabled="!isEditable"
    color="primary"
    label="Regionalhort"
    hide-details
    @update:modelValue="formChanged"
  />
</template>

<script setup lang="ts">
import HortModel from "@/types/model/infrastruktureinrichtung/HortModel";
import { useSaveLeave } from "@/composables/SaveLeave";

interface Props {
  isEditable?: boolean;
}

withDefaults(defineProps<Props>(), {
  isEditable: false,
});

const { formChanged } = useSaveLeave();
const infrastruktureinrichtung = defineModel<HortModel>({
  required: true,
});
</script>
