<template>
  <field-group-card card-title="Allgemeine Informationen zum Verfahren / Vorhaben">
    <v-row justify="center">
      <v-col
        cols="12"
        md="6"
      >
        <tri-switch
          id="sobon_relevant_triswitch"
          ref="sobonRelevantTriswitch"
          v-model="abfrage.sobonRelevant"
          :disabled="!isEditable"
          off-text="Nein"
          on-text="Ja"
          :rules="[notUnspecified]"
        >
          <template #label> SoBoN-relevant <span class="text-secondary">*</span></template>
        </tri-switch>
      </v-col>
      <v-col
        cols="12"
        md="6"
      >
        <v-slide-y-reverse-transition>
          <v-select
            v-if="sobonJahrVisible"
            id="sobon_jahr_dropdown"
            ref="sobonJahrDropdown"
            v-model="abfrage.sobonJahr"
            variant="underlined"
            :disabled="!isEditable"
            :items="lookupStore.sobonVerfahrensgrundsaetzeJahr"
            item-value="key"
            item-title="value"
            :rules="[pflichtfeld]"
            @update:model-value="formChanged"
          >
            <template #label>
              Jahr der anzuwendenden Verfahrensgrundsätze <span class="text-secondary">*</span>
            </template>
          </v-select>
        </v-slide-y-reverse-transition>
      </v-col>
    </v-row>
    <v-row justify="center">
      <v-col
        cols="12"
        md="6"
      >
        <date-picker
          id="bearbeitungsfrist_datepicker"
          ref="bearbeitungsfristDatepicker"
          v-model="abfrage.fristBearbeitung"
          :disabled="!isEditable"
          label="Bearbeitungsfrist"
          :rules="[pflichtfeld]"
          required
        />
      </v-col>
      <v-col
        cols="12"
        md="6"
      >
      </v-col>
    </v-row>
    <v-row justify="center">
      <v-col
        cols="12"
        md="6"
      >
        <v-text-field
          id="bebauungsplannummer_field"
          ref="bebauungsplannummerField"
          v-model="abfrage.bebauungsplannummer"
          variant="underlined"
          :readonly="!isEditable"
          label="Bebauungsplannummer"
          maxlength="255"
          @update:model-value="formChanged"
          :class="isEditable ? '' : 'text-grey-lighten-1'"
        />
      </v-col>
      <v-col
        cols="12"
        md="3"
      >
        <v-text-field
          id="vorhaben_field"
          ref="vorhabenField"
          v-model="nameBauvorhaben"
          :readonly="true"
          variant="underlined"
          label="Vorhaben"
          :class="isEditable ? '' : 'text-grey-lighten-1'"
        />
      </v-col>
      <v-col
        cols="12"
        md="3"
      >
        <div class="d-flex align-center ml-8">
          <v-btn
            id="show_bauvorhaben"
            class="mt-3"
            variant="plain"
            icon="mdi-eye-outline"
            target="_blank"
            :disabled="!vorhabenExists"
            :href="linkVorhaben"
          />
          <v-btn
            id="open_auswahl_bauvorhaben"
            variant="plain"
            class="mt-3"
            icon="mdi-pencil-outline"
            :disabled="!isBauverfahrenEditable"
            @click="isAuswahlBauvorhabenDialogOpen = true"
          />
          <v-btn
            id="bauvorhaben_loeschen"
            variant="plain"
            class="mt-3"
            icon="mdi-delete"
            :disabled="!isBauverfahrenDeleteable"
            @click="deleteBauvorhaben"
          />
        </div>
      </v-col>
    </v-row>
    <v-row justify="center">
      <v-col
        cols="12"
        md="6"
      >
        <v-select
          id="verfahrensstand_dropdown"
          ref="verfahrensstandDropdown"
          v-model="abfrage.verfahrensstand"
          variant="underlined"
          :disabled="!isEditable"
          :items="lookupStore.verfahrensstandBauleitplanverfahren"
          item-value="key"
          item-title="value"
          :rules="[pflichtfeld, notUnspecified]"
          @update:model-value="formChanged"
        >
          <template #label> Verfahrensstand <span class="text-secondary">*</span></template>
        </v-select>
      </v-col>
      <v-col
        cols="12"
        md="6"
      >
        <v-slide-y-reverse-transition>
          <v-text-field
            v-if="verfahrensstandFreieEingabeVisible"
            id="verfahrensstand_freie_eingabe_field"
            ref="verfahrensstandFreieEingabeField"
            v-model="abfrage.verfahrensstandFreieEingabe"
            variant="underlined"
            :readonly="!isEditable"
            label="Freie Eingabe"
            maxlength="1000"
            @update:model-value="formChanged"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-slide-y-reverse-transition>
      </v-col>
    </v-row>
    <v-row justify="center">
      <v-col
        cols="12"
        md="6"
      >
        <date-picker
          id="start_42_verfahren_datepicker"
          ref="start42VerfahrenDatePicker"
          v-model="abfrage.start42Verfahren"
          :disabled="!isEditable || abfrage.start42VerfahrenDatumUnbekannt"
          label="Start 4.2-Verfahren"
          month-picker
          required
          @blur="formChanged"
        />
      </v-col>
      <v-col
        cols="12"
        md="6"
        class="d-flex align-center"
      >
        <v-tooltip location="bottom">
          <template #activator="{ props: activatorProps }">
            <v-icon
              v-bind="activatorProps"
              class="mr-2 mb-2"
            >
              mdi-help-circle-outline
            </v-icon>
          </template>
          <span>{{ start42VerfahrenTooltip }}</span>
        </v-tooltip>
        <v-checkbox
          id="start_42_verfahren_datum_unbekannt_checkbox"
          v-model="abfrage.start42VerfahrenDatumUnbekannt"
          :disabled="!isEditable"
          class="mt-3"
          label="Datum unbekannt / nicht zutreffend"
          color="primary"
          @update:model-value="start42VerfahrenDatumUnbekanntChanged"
        />
      </v-col>
    </v-row>
  </field-group-card>
  <auswahl-bauvorhaben-dialog
    id="auswahl_bauvorhaben_dialog"
    v-model="isAuswahlBauvorhabenDialogOpen"
    v-model:selected-bauvorhaben-id="abfrage.bauvorhaben"
    @vorhaben-uebernehmen="vorhabenUebernehmen"
  />
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import FieldGroupCard from "@/components/common/FieldGroupCard.vue";
import BauleitplanverfahrenModel from "@/types/model/abfrage/BauleitplanverfahrenModel";
import {
  UncertainBoolean,
  BauvorhabenDto,
  BauleitplanverfahrenDtoVerfahrensstandEnum,
} from "@/api/api-client/isi-backend";
import { pflichtfeld, notUnspecified } from "@/utils/FieldValidationRules";
import TriSwitch from "@/components/common/TriSwitch.vue";
import DatePicker from "@/components/common/DatePicker.vue";
import { useLookupStore } from "@/stores/LookupStore";
import { useSaveLeave } from "@/composables/SaveLeave";

const { getBauvorhabenById } = useBauvorhabenApi();
import { useAbfrageSecurity } from "@/composables/security/AbfrageSecurity";
import _ from "lodash";
import AuswahlBauvorhabenDialog from "@/components/common/AuswahlBauvorhabenDialog.vue";
import { useBauvorhabenApi } from "@/composables/requests/BauvorhabenApi";
import { createBauvorhabenDto } from "@/utils/Factories";

interface Props {
  isEditable?: boolean;
}

const { formChanged } = useSaveLeave();
const lookupStore = useLookupStore();
const { isEditableByAbfrageerstellung, isEditableBySachbearbeitung } = useAbfrageSecurity();
const abfrage = defineModel<BauleitplanverfahrenModel>({ required: true });
const verfahrensstandFreieEingabeVisible = ref(false);
const sobonJahrVisible = ref(false);
const bauvorhaben = ref<BauvorhabenDto>(createBauvorhabenDto());
const isAuswahlBauvorhabenDialogOpen = ref(false);
const isBauverfahrenEditable = computed(() => {
  return isEditableByAbfrageerstellung.value || isEditableBySachbearbeitung.value;
});
const isBauverfahrenDeleteable = computed(() => {
  return (
    (isEditableByAbfrageerstellung.value || isEditableBySachbearbeitung.value) && !_.isEmpty(abfrage.value.bauvorhaben)
  );
});
const nameBauvorhaben = computed(() => {
  return !_.isEmpty(bauvorhaben.value.nameVorhaben) ? bauvorhaben.value.nameVorhaben : "";
});

const appBase = `${window.location.origin}${window.location.pathname}`.replace(/\/+$/, "");

watch(
  () => abfrage.value.bauvorhaben,
  async (newValue, oldValue) => {
    if (!_.isUndefined(oldValue) && newValue !== oldValue) {
      formChanged();
    }

    await getBauvorhaben();
  },
  { immediate: true },
);

/**
 * Lädt das aktuell referenzierte Bauvorhaben anhand der gespeicherten ID
 * und setzt es für die Anzeige im Formular.
 */
async function getBauvorhaben(): Promise<void> {
  if (!_.isNil(abfrage.value.bauvorhaben) && !_.isEmpty(abfrage.value.bauvorhaben)) {
    try {
      bauvorhaben.value = await getBauvorhabenById(abfrage.value.bauvorhaben);
    } catch {
      bauvorhaben.value = createBauvorhabenDto();
    }
  } else {
    bauvorhaben.value = createBauvorhabenDto();
  }
}

withDefaults(defineProps<Props>(), { isEditable: false });

watch(
  () => abfrage.value.sobonRelevant,
  (value) => {
    if (value === UncertainBoolean.True) {
      sobonJahrVisible.value = true;
    } else {
      sobonJahrVisible.value = false;
      abfrage.value.sobonJahr = undefined;
    }
  },
  { immediate: true },
);

watch(
  () => abfrage.value.verfahrensstand,
  (value) => {
    if (value === BauleitplanverfahrenDtoVerfahrensstandEnum.FreieEingabe) {
      verfahrensstandFreieEingabeVisible.value = true;
    } else {
      verfahrensstandFreieEingabeVisible.value = false;
      abfrage.value.verfahrensstandFreieEingabe = undefined;
    }
  },
  { immediate: true },
);

function deleteBauvorhaben(): void {
  abfrage.value.bauvorhaben = undefined;
  formChanged();
}

const start42VerfahrenTooltip =
  "Wenn Datum noch nicht bekannt, bitte Schätzung eintragen. Wenn kein 4.2 Verfahren vorgesehen bitte 'Datum unbekannt / nicht zutreffend' ankreuzen";

function start42VerfahrenDatumUnbekanntChanged(): void {
  formChanged();
  if (abfrage.value.start42VerfahrenDatumUnbekannt) {
    abfrage.value.start42Verfahren = undefined;
  }
}

const vorhabenExists = computed(() => {
  return !_.isEmpty(bauvorhaben.value.id);
});

const linkVorhaben = computed(() => {
  return vorhabenExists.value ? `${appBase}/#/bauvorhaben/${encodeURIComponent(bauvorhaben.value.id as string)}` : "";
});

function vorhabenUebernehmen(value: string | undefined): void {
  formChanged();
}
</script>
