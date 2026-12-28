<template>
  <v-text-field
    id="infrastruktureinrichtung_fertigstellungsmonat"
    ref="infrastruktureinrichtungFertigstellungsmonat"
    v-model="infrastruktureinrichtung.fertigstellungsmonat"
    label="Fertigstellungsmonat (1–12)"
    variant="underlined"
    :rules="[digits, min(1), max(12)]"
    :readonly="!isEditable"
    maxlength="2"
    :class="isEditable ? '' : 'text-grey-lighten-1'"
    @update:model-value="formChanged"
  />
</template>

<script setup lang="ts">
import KinderkrippeModel from "@/types/model/infrastruktureinrichtung/KinderkrippeModel";
import KindergartenModel from "@/types/model/infrastruktureinrichtung/KindergartenModel";
import HausFuerKinderModel from "@/types/model/infrastruktureinrichtung/HausFuerKinderModel";
import HortModel from "@/types/model/infrastruktureinrichtung/HortModel";
import TagesheimModel from "@/types/model/infrastruktureinrichtung/TagesheimModel";
import { digits, min, max } from "@/utils/FieldValidationRules";
import { useSaveLeave } from "@/composables/SaveLeave";

interface Props {
  isEditable?: boolean;
}

withDefaults(defineProps<Props>(), { isEditable: false });

const { formChanged } = useSaveLeave();
const infrastruktureinrichtung = defineModel<
  KinderkrippeModel | KindergartenModel | HausFuerKinderModel | HortModel | TagesheimModel
>({
  required: true,
});
</script>
