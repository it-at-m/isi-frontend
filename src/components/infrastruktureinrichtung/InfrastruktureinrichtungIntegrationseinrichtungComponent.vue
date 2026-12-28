<template>
  <v-checkbox
    id="integrationseinrichtung_checkbox"
    ref="integrationseinrichtungKitaCheckbox"
    v-model="infrastruktureinrichtung.integrationseinrichtung"
    :disabled="!isEditable"
    color="primary"
    label="Integrationseinrichtung"
    hide-details
    @update:model-value="formChanged"
  />
</template>

<script setup lang="ts">
import KinderkrippeModel from "@/types/model/infrastruktureinrichtung/KinderkrippeModel";
import KindergartenModel from "@/types/model/infrastruktureinrichtung/KindergartenModel";
import HausFuerKinderModel from "@/types/model/infrastruktureinrichtung/HausFuerKinderModel";
import HortModel from "@/types/model/infrastruktureinrichtung/HortModel";
import TagesheimModel from "@/types/model/infrastruktureinrichtung/TagesheimModel";
import { useSaveLeave } from "@/composables/SaveLeave";

interface Props {
  isEditable?: boolean;
}

withDefaults(defineProps<Props>(), {
  isEditable: false,
});

const { formChanged } = useSaveLeave();
const infrastruktureinrichtung = defineModel<
  KinderkrippeModel | KindergartenModel | HausFuerKinderModel | HortModel | TagesheimModel
>({
  required: true,
});
</script>
