<template>
  <field-group-card card-title="Einrichtungsträger">
    <v-row justify="center">
      <v-col
        cols="12"
        md="6"
      >
        <v-select
          id="infrastruktureinrichtung_einrichtungstraeger_dropdown"
          v-model="infrastruktureinrichtung.einrichtungstraeger"
          :items="einrichtungstraegerList"
          label="Art des Trägers"
          variant="underlined"
          item-value="key"
          item-title="value"
          :disabled="!isEditable"
          @update:model-value="formChanged"
        >
        </v-select>
      </v-col>
      <v-col
        cols="12"
        md="6"
      >
        <v-text-field
          id="infrastruktureinrichtung_name_traeger"
          ref="infrastruktureinrichtungNameTraeger"
          v-model="infrastruktureinrichtung.nameTraeger"
          label="Name des Trägers"
          variant="underlined"
          :readonly="!isEditable"
          maxlength="255"
          :class="isEditable ? '' : 'text-grey-lighten-1'"
          @update:modelValue="formChanged"
        />
      </v-col>
    </v-row>
    <infrastruktureinrichtung-link-ke-plus-component
      id="infrastruktureinrichtung_link_ke_plus_component"
      v-model="infrastruktureinrichtung"
      :is-editable="isEditable"
    />
  </field-group-card>
</template>

<script setup lang="ts">
import FieldGroupCard from "@/components/common/FieldGroupCard.vue";
import { useLookupStore } from "@/stores/LookupStore";
import { useSaveLeave } from "@/composables/SaveLeave";
import { computed } from "vue";
import type KinderkrippeModel from "@/types/model/infrastruktureinrichtung/KinderkrippeModel";
import type KindergartenModel from "@/types/model/infrastruktureinrichtung/KindergartenModel";
import type HausFuerKinderModel from "@/types/model/infrastruktureinrichtung/HausFuerKinderModel";
import HortModel from "@/types/model/infrastruktureinrichtung/HortModel";
import InfrastruktureinrichtungLinkKePlusComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungLinkKePlusComponent.vue";

interface Props {
  isEditable?: boolean;
}
withDefaults(defineProps<Props>(), { isEditable: false });
const infrastruktureinrichtung = defineModel<KinderkrippeModel | KindergartenModel | HausFuerKinderModel | HortModel>({
  required: true,
});
const lookupStore = useLookupStore();
const emit = defineEmits(["update:modelValue"]);
const { formChanged } = useSaveLeave();
const einrichtungstraegerList = computed(
  () => lookupStore.einrichtungstraegerKinderkrippeKindergartenHausFuerKinderHort,
);
</script>
