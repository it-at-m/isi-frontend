<template>
  <v-checkbox
    id="kitz_checkbox"
    ref="kitzCheckbox"
    v-model="infrastruktureinrichtung.kitz"
    :disabled="!isEditable"
    class="mx-3"
    color="primary"
    label="KiTZ"
    hide-details
    @update:modelValue="formChanged"
  />
</template>

<script setup lang="ts">
import HausFuerKinderModel from "@/types/model/infrastruktureinrichtung/HausFuerKinderModel";
import { useSaveLeave } from "@/composables/SaveLeave";

interface Props {
  isEditable?: boolean;
}

withDefaults(defineProps<Props>(), {
  isEditable: false,
});

const { formChanged } = useSaveLeave();
const infrastruktureinrichtung = defineModel<HausFuerKinderModel>({
  required: true,
});
</script>
