<template>
  <infrastruktureinrichtung-einrichtungstraeger-component
    id="infrastruktureinrichtung_einrichtungstraeger_component"
    v-model="hausFuerKinder"
    :is-editable="isEditable"
  />
  <field-group-card card-title="Anzahl Plätze und Belegung">
    <v-row justify="center">
      <v-col
        cols="12"
        md="6"
      >
        <num-field
          id="infrastruktureinrichtung_haus_fuer_kinder_gesamtplaetze_nach_be"
          v-model="hausFuerKinder.gesamtplaetzeNachBE"
          label="Gesamtplätze nach BE"
          integer
          :readonly="!isEditable"
          :class="isEditable ? '' : 'text-grey-lighten-1'"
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
        <num-field
          id="infrastruktureinrichtung_haus_fuer_kinder_kinderkrippenplaetze_nach_be"
          v-model="hausFuerKinder.kinderkrippenplaetzeNachBE"
          label="Kinderkrippenplätze nach BE"
          integer
          :readonly="!isEditable"
          :class="isEditable ? '' : 'text-grey-lighten-1'"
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
        <num-field
          id="infrastruktureinrichtung_haus_fuer_kinder_soll_belegung_kinderkrippenplaetze_ke_plus"
          v-model="hausFuerKinder.sollBelegungKinderkrippenplaetzeKePlus"
          label="Soll-Belegung Kinderkrippenplätze lt. ke+"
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
          id="infrastruktureinrichtung_haus_fuer_kinder_soll_belegung_kinderkrippenplaetze"
          v-model="hausFuerKinder.sollBelegungKinderkrippenplaetze"
          label="Soll-Belegung Kinderkrippenplätze"
          integer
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
          id="infrastruktureinrichtung_haus_fuer_kinder_belegung_kinderkrippenplaetze"
          v-model="hausFuerKinder.belegungKinderkrippenplaetze"
          label="Belegung Kinderkrippenplätze"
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
          id="infrastruktureinrichtung_haus_fuer_kinder_ueberregionale_kinderkrippenplaetze"
          v-model="hausFuerKinder.ueberregionaleKinderkrippenplaetze"
          label="Überregionale Kinderkrippenplätze"
          integer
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
          id="infrastruktureinrichtung_haus_fuer_kinder_integrationsplaetze_kinderkrippe_ke_plus"
          v-model="hausFuerKinder.integrationsplaetzeKinderkrippeKePlus"
          label="Integrationsplätze Kinderkrippe lt. ke+"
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
          id="infrastruktureinrichtung_haus_fuer_kinder_integrationsplaetze_kinderkrippe"
          v-model="hausFuerKinder.integrationsplaetzeKinderkrippe"
          label="Integrationsplätze Kinderkrippe"
          integer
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
          id="infrastruktureinrichtung_haus_fuer_kinder_belegung_integrationsplaetze_kinderkrippe"
          v-model="hausFuerKinder.belegungIntegrationsplaetzeKinderkrippe"
          label="Belegung Integrationsplätze Kinderkrippe"
          integer
          :readonly="!isEditable"
          :class="isEditable ? '' : 'text-grey-lighten-1'"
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
        <num-field
          id="infrastruktureinrichtung_haus_fuer_kinder_kindergartenplaetze_nach_be"
          v-model="hausFuerKinder.kindergartenplaetzeNachBE"
          label="Kindergartenplätze nach BE"
          integer
          :readonly="!isEditable"
          :class="isEditable ? '' : 'text-grey-lighten-1'"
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
        <num-field
          id="infrastruktureinrichtung_haus_fuer_kinder_soll_belegung_kindergartenplaetze_ke_plus"
          v-model="hausFuerKinder.sollBelegungKindergartenplaetzeKePlus"
          label="Soll-Belegung Kindergartenplätze lt. ke+"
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
          id="infrastruktureinrichtung_haus_fuer_kinder_soll_belegung_kindergartenplaetze"
          v-model="hausFuerKinder.sollBelegungKindergartenplaetze"
          label="Soll-Belegung Kindergartenplätze"
          integer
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
          id="infrastruktureinrichtung_haus_fuer_kinder_belegung_kindergartenplaetze"
          v-model="hausFuerKinder.belegungKindergartenplaetze"
          label="Belegung Kindergartenplätze"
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
          id="infrastruktureinrichtung_haus_fuer_kinder_ueberregionale_kindergartenplaetze"
          v-model="hausFuerKinder.ueberregionaleKindergartenplaetze"
          label="Überregionale Kindergartenplätze"
          integer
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
          id="infrastruktureinrichtung_haus_fuer_kinder_integrationsplaetze_kindergarten_ke_plus"
          v-model="hausFuerKinder.integrationsplaetzeKindergartenKePlus"
          label="Integrationsplätze Kindergarten lt. ke+"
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
          id="infrastruktureinrichtung_haus_fuer_kinder_integrationsplaetze_kindergarten"
          v-model="hausFuerKinder.integrationsplaetzeKindergarten"
          label="Integrationsplätze Kindergarten"
          integer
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
          id="infrastruktureinrichtung_haus_fuer_kinder_belegung_integrationsplaetze_kindergarten"
          v-model="hausFuerKinder.belegungIntegrationsplaetzeKindergarten"
          label="Belegung Integrationsplätze Kindergarten"
          integer
          :readonly="!isEditable"
          :class="isEditable ? '' : 'text-grey-lighten-1'"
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
        <num-field
          id="infrastruktureinrichtung_hausFuerKinder_hortplaetze_nach_be"
          v-model="hausFuerKinder.hortplaetzeNachBE"
          label="Hortplätze nach BE"
          integer
          :readonly="!isEditable"
          :class="isEditable ? '' : 'text-grey-lighten-1'"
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
        <num-field
          id="infrastruktureinrichtung_hausFuerKinder_soll_belegung_hort_ke_plus"
          v-model="hausFuerKinder.sollBelegungHortplaetzeKePlus"
          label="Soll-Belegung Hortplätze lt. ke+"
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
          id="infrastruktureinrichtung_hausFuerKinder_soll_belegung_hort"
          v-model="hausFuerKinder.sollBelegungHortplaetze"
          label="Soll-Belegung Hortplätze"
          integer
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
          id="infrastruktureinrichtung_hausFuerKinder_belegung_hort"
          v-model="hausFuerKinder.belegungHortplaetze"
          label="Belegung Hortplätze"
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
          id="infrastruktureinrichtung_hausFuerKinder_ueberregionale_hortplaetze"
          v-model="hausFuerKinder.ueberregionaleHortplaetze"
          label="Überregionale Hortplätze"
          integer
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
          id="infrastruktureinrichtung_hausFuerKinder_integrationsplaetze_hort_ke_plus"
          v-model="hausFuerKinder.integrationsplaetzeHortKePlus"
          label="Integrationsplätze Hort lt. ke+"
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
          id="infrastruktureinrichtung_hausFuerKinder_integrationsplaetze_hort"
          v-model="hausFuerKinder.integrationsplaetzeHort"
          label="Integrationsplätze Hort"
          integer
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
          id="infrastruktureinrichtung_hausFuerKinder_belegung_integrationsplaetze_hort"
          v-model="hausFuerKinder.belegungIntegrationsplaetzeHort"
          label="Belegung Integrationsplätze Hort"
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
</template>

<script setup lang="ts">
import PlatzverteilungComponent from "@/components/infrastruktureinrichtung/PlatzverteilungComponent.vue";
import { PlanungsbereichArt } from "@/stores/PlanungsbereichStore";
import { eigenerGrundschulsprengel, eigenerKitaplanungsbereich } from "@/utils/Platzverteilung";
import HausFuerKinderModel from "@/types/model/infrastruktureinrichtung/HausFuerKinderModel";
import FieldGroupCard from "@/components/common/FieldGroupCard.vue";
import NumField from "@/components/common/NumField.vue";
import InfrastruktureinrichtungEinrichtungstraegerComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungEinrichtungstraegerComponent.vue";

interface Props {
  isEditable?: boolean;
}

withDefaults(defineProps<Props>(), { isEditable: false });
const hausFuerKinder = defineModel<HausFuerKinderModel>({ required: true });
</script>
