<template>
  <div>
    <einrichtungstraeger-component
      v-model="hausFuerKinder"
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
            id="infrastruktureinrichtung_hausFuerKinder_anzahlKinderkrippePlaetze"
            v-model="hausFuerKinder.anzahlKinderkrippePlaetze"
            label="Anzahl der Kinderkrippenplätze"
            integer
            :readonly="!isEditable"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_hausFuerKinder_anzahlKindergartenPlaetze"
            v-model="hausFuerKinder.anzahlKindergartenPlaetze"
            label="Anzahl der Kindergartenplätze"
            integer
            :readonly="!isEditable"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
      </v-row>
      <v-row>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_hausFuerKinder_anzahlHortPlaetze"
            v-model="hausFuerKinder.anzahlHortPlaetze"
            label="Anzahl der Hortplätze"
            integer
            :readonly="!isEditable"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        />
      </v-row>
      <v-row>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_hausFuerKinder_anzahlKinderkrippeGruppen"
            v-model="hausFuerKinder.anzahlKinderkrippeGruppen"
            label="Anzahl der Kinderkrippengruppen"
            integer
            :readonly="!isEditable"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_hausFuerKinder_anzahlKindergartenGruppen"
            v-model="hausFuerKinder.anzahlKindergartenGruppen"
            label="Anzahl der Kindergartengruppen"
            integer
            :readonly="!isEditable"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
      </v-row>
      <v-row>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_hausFuerKinder_anzahlHortGruppen"
            v-model="hausFuerKinder.anzahlHortGruppen"
            label="Anzahl der Hortgruppen"
            integer
            :readonly="!isEditable"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        />
      </v-row>
      <v-row>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_hausFuerKinder_wohnungsnaheKinderkrippePlaetze"
            v-model="hausFuerKinder.wohnungsnaheKinderkrippePlaetze"
            label="Anzahl der wohnungsnahen Kinderkrippenplätze"
            integer
            :readonly="!isEditable"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_hausFuerKinder_wohnungsnaheKindergartenPlaetze"
            v-model="hausFuerKinder.wohnungsnaheKindergartenPlaetze"
            label="Anzahl der wohnungsnahen Kindergartenplätze"
            integer
            :readonly="!isEditable"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
      </v-row>
      <v-row>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_hausFuerKinder_wohnungsnaheHortPlaetze"
            v-model="hausFuerKinder.wohnungsnaheHortPlaetze"
            label="Anzahl der wohnungsnahen Hortplätze"
            integer
            :readonly="!isEditable"
            :class="isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        />
        <v-row />
      </v-row>
    </field-group-card>
    <field-group-card card-title="Verteilung auf Planungsbereiche">
      <platzverteilung-component
        v-model="hausFuerKinder.verteilungKitaplanungsbereiche"
        :art="PlanungsbereichArt.Kitaplanungsbereich"
        bezeichnung="der Kita-Plätze (Krippe und Kindergarten)"
        :eigener-planungsbereich="eigenerKitaplanungsbereich(hausFuerKinder.verortung)"
        :is-editable="isEditable"
        id-prefix="infrastruktureinrichtung_haus_fuer_kinder_verteilung_kitaplanungsbereiche"
      />
      <v-divider class="my-4" />
      <platzverteilung-component
        v-model="hausFuerKinder.verteilungGrundschulsprengel"
        :art="PlanungsbereichArt.Grundschulsprengel"
        bezeichnung="der Hortplätze"
        :eigener-planungsbereich="eigenerGrundschulsprengel(hausFuerKinder.verortung)"
        :is-editable="isEditable"
        id-prefix="infrastruktureinrichtung_haus_fuer_kinder_verteilung_grundschulsprengel"
      />
    </field-group-card>
  </div>
</template>

<script setup lang="ts">
import PlatzverteilungComponent from "@/components/infrastruktureinrichtung/PlatzverteilungComponent.vue";
import { PlanungsbereichArt } from "@/stores/PlanungsbereichStore";
import { eigenerGrundschulsprengel, eigenerKitaplanungsbereich } from "@/utils/Platzverteilung";
import HausFuerKinderModel from "@/types/model/infrastruktureinrichtung/HausFuerKinderModel";
import FieldGroupCard from "@/components/common/FieldGroupCard.vue";

import EinrichtungstraegerComponent from "@/components/infrastruktureinrichtung/EinrichtungstraegerComponent.vue";
import { useLookupStore } from "@/stores/LookupStore";
import { computed } from "vue";
import NumField from "@/components/common/NumField.vue";

interface Props {
  isEditable?: boolean;
  isEinrichtungstraegerRequired?: boolean;
}

const lookupStore = useLookupStore();
withDefaults(defineProps<Props>(), { isEditable: false, isEinrichtungstraegerRequired: false });
const hausFuerKinder = defineModel<HausFuerKinderModel>({ required: true });
const einrichtungstraegerList = computed(() => lookupStore.einrichtungstraeger);
</script>
