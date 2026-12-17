<template>
  <field-group-card card-title="Allgemeine Informationen zur Abfrage">
    <v-row justify="center">
      <v-col cols="12">
        <v-textarea
          id="anmerkung_field"
          ref="anmerkungField"
          v-model="abfrage.anmerkung"
          :readonly="!isEditable"
          variant="underlined"
          label="Anmerkungen"
          auto-grow
          rows="1"
          maxlength="2000"
          @update:model-value="formChanged"
          :class="isEditable ? '' : 'text-grey-lighten-1'"
        />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <eakte
          id="eakte_component"
          ref="eakteComponent"
          v-model="abfrage.linkEakte"
          :is-editable="isEakteEditable"
        />
      </v-col>
    </v-row>
  </field-group-card>
</template>

<script setup lang="ts">
import FieldGroupCard from "@/components/common/FieldGroupCard.vue";
import BaugenehmigungsverfahrenModel from "@/types/model/abfrage/BaugenehmigungsverfahrenModel";
import Eakte from "@/components/common/Eakte.vue";
import { useSaveLeave } from "@/composables/SaveLeave";

interface Props {
  isEditable?: boolean;
  isEakteEditable?: boolean;
}

const { formChanged } = useSaveLeave();
const abfrage = defineModel<BaugenehmigungsverfahrenModel>({ required: true });

withDefaults(defineProps<Props>(), { isEditable: false, isEakteEditable: false });
</script>
