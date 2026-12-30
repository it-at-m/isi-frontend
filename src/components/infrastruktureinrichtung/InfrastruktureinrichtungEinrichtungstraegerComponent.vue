<template>
  <field-group-card card-title="Einrichtungsträger">
    <v-row justify="start">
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
          :disabled="!einrichtungstraegerEditable"
          @update:model-value="formChanged"
        >
        </v-select>
      </v-col>
      <v-col
        v-if="nameTraegerVisible"
        cols="12"
        md="6"
      >
        <v-text-field
          id="infrastruktureinrichtung_name_traeger"
          ref="infrastruktureinrichtungNameTraeger"
          v-model="infrastruktureinrichtung.nameTraeger"
          label="Name des Trägers"
          variant="underlined"
          :readonly="!props.isEditable"
          maxlength="255"
          :class="props.isEditable ? '' : 'text-grey-lighten-1'"
          @update:model-value="formChanged"
        />
      </v-col>
    </v-row>
    <infrastruktureinrichtung-link-ke-plus-component
      id="infrastruktureinrichtung_link_ke_plus_component"
      v-model="infrastruktureinrichtung"
      :is-editable="props.isEditable"
    />
  </field-group-card>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type KinderkrippeModel from "@/types/model/infrastruktureinrichtung/KinderkrippeModel";
import type KindergartenModel from "@/types/model/infrastruktureinrichtung/KindergartenModel";
import type HausFuerKinderModel from "@/types/model/infrastruktureinrichtung/HausFuerKinderModel";
import type HortModel from "@/types/model/infrastruktureinrichtung/HortModel";
import type TagesheimModel from "@/types/model/infrastruktureinrichtung/TagesheimModel";

import FieldGroupCard from "@/components/common/FieldGroupCard.vue";
import InfrastruktureinrichtungLinkKePlusComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungLinkKePlusComponent.vue";
import { useLookupStore } from "@/stores/LookupStore";
import { useSaveLeave } from "@/composables/SaveLeave";
import { InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum } from "@/api/api-client/isi-backend";

interface Props {
  isEditable?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: false,
});

const infrastruktureinrichtung = defineModel<
  KinderkrippeModel | KindergartenModel | HausFuerKinderModel | HortModel | TagesheimModel
>({
  required: true,
});

const lookupStore = useLookupStore();
const { formChanged } = useSaveLeave();

const einrichtungstraegerList = computed(
  () => lookupStore.einrichtungstraegerKinderkrippeKindergartenHausFuerKinderHort,
);

const isTagesheim = computed(
  () =>
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
    InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Tagesheim,
);

const nameTraegerVisible = computed(() => !isTagesheim.value);

const einrichtungstraegerEditable = computed(() => (isTagesheim.value ? false : props.isEditable));
</script>
