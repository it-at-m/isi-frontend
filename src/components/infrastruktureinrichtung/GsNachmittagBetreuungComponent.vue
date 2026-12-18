<template>
  <div>
    <einrichtungstraeger-component
      v-model="gsNachmittagBetreuung"
      :einrichtungstraeger-list="einrichtungstraegerList"
      :is-editable="isEditable"
      :is-einrichtungstraeger-required="isEinrichtungstraegerRequired"
    />
    <field-group-card>
      <v-row justify="center">
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_gsNachmittagBetreuung_anzahlHortPlaetze"
            v-model="gsNachmittagBetreuung.anzahlHortPlaetze"
            label="Anzahl der Hortplätze"
            integer
            required
            :readonly="!isEditable"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_gsNachmittagBetreuung_anzahlHortGruppen"
            v-model="gsNachmittagBetreuung.anzahlHortGruppen"
            label="Anzahl der Hortgruppen"
            integer
            required
            :readonly="!isEditable"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
      </v-row>
      <v-row justify="center">
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_gsNachmittagBetreuung_wohnungsnaheHortPlaetze"
            v-model="gsNachmittagBetreuung.wohnungsnaheHortPlaetze"
            label="Anzahl der wohnungsnahen Hortplätze"
            integer
            :readonly="!isEditable"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <v-select
            id="infrastruktureinrichtung_gsNachmittagBetreuung_artGsNachmittagBetreuung"
            v-model="gsNachmittagBetreuung.artGsNachmittagBetreuung"
            :items="artGsNachmittagBetreuungList"
            variant="underlined"
            item-title="value"
            item-value="key"
            label="Art der Nachmittagsbetreuung für Grundschulkinder"
            :disabled="!isEditable"
            @update:model-value="formChanged"
          />
        </v-col>
      </v-row>
    </field-group-card>
    <field-group-card card-title="Verteilung auf Planungsbereiche">
      <platzverteilung-component
        v-model="gsNachmittagBetreuung.verteilungGrundschulsprengel"
        :art="PlanungsbereichArt.Grundschulsprengel"
        bezeichnung="der Hortplätze"
        :eigener-planungsbereich="eigenerGrundschulsprengel(gsNachmittagBetreuung.verortung)"
        :is-editable="isEditable"
        id-prefix="infrastruktureinrichtung_gs_nachmittag_betreuung_verteilung_grundschulsprengel"
      />
    </field-group-card>
  </div>
</template>

<script setup lang="ts">
import PlatzverteilungComponent from "@/components/infrastruktureinrichtung/PlatzverteilungComponent.vue";
import { PlanungsbereichArt } from "@/stores/PlanungsbereichStore";
import { eigenerGrundschulsprengel } from "@/utils/Platzverteilung";
import GsNachmittagBetreuungModel from "@/types/model/infrastruktureinrichtung/GsNachmittagBetreuungModel";
import FieldGroupCard from "@/components/common/FieldGroupCard.vue";
import EinrichtungstraegerComponent from "@/components/infrastruktureinrichtung/EinrichtungstraegerComponent.vue";
import { useLookupStore } from "@/stores/LookupStore";
import { useSaveLeave } from "@/composables/SaveLeave";
import { computed } from "vue";
import NumField from "@/components/common/NumField.vue";

interface Props {
  isEditable?: boolean;
  isEinrichtungstraegerRequired?: boolean;
}

const { formChanged } = useSaveLeave();
const lookupStore = useLookupStore();
withDefaults(defineProps<Props>(), { isEditable: false, isEinrichtungstraegerRequired: false });
const gsNachmittagBetreuung = defineModel<GsNachmittagBetreuungModel>({ required: true });
const artGsNachmittagBetreuungList = computed(() => lookupStore.artGsNachmittagBetreuung);
const einrichtungstraegerList = computed(() => lookupStore.einrichtungstraeger);
</script>
