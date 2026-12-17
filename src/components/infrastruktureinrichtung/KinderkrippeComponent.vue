<template>
  <div>
    <infrastruktureinrichtung-einrichtungstraeger-component
      id="infrastruktureinrichtung_einrichtungstraeger_component"
      v-model="kinderkrippe"
      :is-editable="isEditable"
    />
    <field-group-card card-title="Anzahl Plätze und Belegung">
      <v-row justify="center">
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_kinderkrippe_gesamtplaetze_nach_be"
            v-model="kinderkrippe.gesamtplaetzeNachBE"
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
          <num-field
            id="infrastruktureinrichtung_kinderkrippe_kinderkrippenplaetze_nach_be"
            v-model="kinderkrippe.kinderkrippenplaetzeNachBE"
            label="Kinderkrippenplätze nach BE"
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
            id="infrastruktureinrichtung_kinderkrippe_soll_belegung_kinderkrippenplaetze_ke_plus"
            v-model="kinderkrippe.sollBelegungKinderkrippenplaetzeKePlus"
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
            id="infrastruktureinrichtung_kinderkrippe_soll_belegung_kinderkrippenplaetze"
            v-model="kinderkrippe.sollBelegungKinderkrippenplaetze"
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
            id="infrastruktureinrichtung_kinderkrippe_belegung_kinderkrippenplaetze"
            v-model="kinderkrippe.belegungKinderkrippenplaetze"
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
            id="infrastruktureinrichtung_kinderkrippe_ueberregionale_kinderkrippenplaetze"
            v-model="kinderkrippe.ueberregionaleKinderkrippenplaetze"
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
            id="infrastruktureinrichtung_kinderkrippe_integrationsplaetze_kinderkrippe_ke_plus"
            v-model="kinderkrippe.integrationsplaetzeKinderkrippeKePlus"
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
            id="infrastruktureinrichtung_kinderkrippe_integrationsplaetze_kinderkrippe"
            v-model="kinderkrippe.integrationsplaetzeKinderkrippe"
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
            id="infrastruktureinrichtung_kinderkrippe_belegung_integrationsplaetze_kinderkrippe_ke_plus"
            v-model="kinderkrippe.belegungIntegrationsplaetzeKinderkrippe"
            label="Belegung Integrationsplätze Kinderkrippe"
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
        v-model="kinderkrippe.verteilungKitaplanungsbereiche"
        :art="PlanungsbereichArt.Kitaplanungsbereich"
        bezeichnung="der Kinderkrippenplätze"
        :eigener-planungsbereich="eigenerKitaplanungsbereich(kinderkrippe.verortung)"
        :is-editable="isEditable"
        id-prefix="infrastruktureinrichtung_kinderkrippe_verteilung_kitaplanungsbereiche"
      />
    </field-group-card>
  </div>
</template>

<script setup lang="ts">
import PlatzverteilungComponent from "@/components/infrastruktureinrichtung/PlatzverteilungComponent.vue";
import { PlanungsbereichArt } from "@/stores/PlanungsbereichStore";
import { eigenerKitaplanungsbereich } from "@/utils/Platzverteilung";
import KinderkrippeModel from "@/types/model/infrastruktureinrichtung/KinderkrippeModel";
import FieldGroupCard from "@/components/common/FieldGroupCard.vue";
import NumField from "@/components/common/NumField.vue";
import InfrastruktureinrichtungEinrichtungstraegerComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungEinrichtungstraegerComponent.vue";

interface Props {
  isEditable: boolean;
}

withDefaults(defineProps<Props>(), { isEditable: false });
const kinderkrippe = defineModel<KinderkrippeModel>({ required: true });
</script>
