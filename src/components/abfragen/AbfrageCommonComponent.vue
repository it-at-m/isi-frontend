<template>
  <div>
    <statusleiste-component :status="abfrage.statusAbfrage" />
    <field-group-card>
      <v-alert
        v-if="isEditable"
        id="abfrage_entwurf_hinweis"
        type="info"
        density="compact"
        class="mb-4"
      >
        {{ entwurfHinweis }}
      </v-alert>
      <v-row justify="center">
        <v-col cols="12">
          <v-text-field
            id="name_field"
            ref="nameAbfrageField"
            v-model.trim="abfrage.name"
            variant="underlined"
            :readonly="!isEditable"
            :rules="[pflichtfeld]"
            maxlength="70"
            validate-on="blur"
            @update:model-value="formChanged"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          >
            <template #label>
              <span class="text-primary"> Name der Abfrage <span class="text-secondary">*</span> </span>
            </template>
          </v-text-field>
        </v-col>
      </v-row>
    </field-group-card>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import AbfrageModel from "@/types/model/abfrage/AbfrageModel";
import { AbfrageDtoArtAbfrageEnum } from "@/api/api-client/isi-backend";
import { pflichtfeld } from "@/utils/FieldValidationRules";
import FieldGroupCard from "@/components/common/FieldGroupCard.vue";
import StatusleisteComponent from "./StatusleisteComponent.vue";
import { useSaveLeave } from "@/composables/SaveLeave";

interface Props {
  isEditable?: boolean;
  isNew?: boolean;
}

const { formChanged } = useSaveLeave();
const abfrage = defineModel<AbfrageModel>({ required: true });

withDefaults(defineProps<Props>(), { isEditable: false, isNew: false });

/**
 * Hinweis, welche Angaben zum Speichern als Entwurf erforderlich sind.
 * Ein Baugenehmigungsverfahren hat keine Angabe zur SoBoN-Relevanz.
 */
const entwurfHinweis = computed(() => {
  const pflichtangaben =
    abfrage.value.artAbfrage === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren
      ? "der Name der Abfrage und die Bearbeitungsfrist"
      : "der Name der Abfrage, die Angabe 'SoBoN-relevant' und die Bearbeitungsfrist";
  return `Zum Speichern als Entwurf sind nur ${pflichtangaben} erforderlich. Alle weiteren Pflichtfelder (*) werden erst bei der Freigabe geprüft.`;
});
</script>
