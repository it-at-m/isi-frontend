<template>
  <div>
    <infrastruktureinrichtung-einrichtungstraeger-component
      id="infrastruktureinrichtung_einrichtungstraeger_component"
      v-model="kindergarten"
      :is-editable="isEditable"
    />
    <field-group-card>
      <v-row justify="center">
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_kindergarten_gesamtplaetze_nach_be"
            v-model="kindergarten.gesamtplaetzeNachBE"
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
            id="infrastruktureinrichtung_kindergarten_kindergartenplaetze_nach_be"
            v-model="kindergarten.kindergartenplaetzeNachBE"
            label="Kindergartenplätze nach BE"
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
            id="infrastruktureinrichtung_kindergarten_soll_belegung_kindergartenplaetze_ke_plus"
            v-model="kindergarten.sollBelegungKindergartenplaetzeKePlus"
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
            id="infrastruktureinrichtung_kindergarten_soll_belegung_kindergartenplaetze"
            v-model="kindergarten.sollBelegungKindergartenplaetze"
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
            id="infrastruktureinrichtung_kindergarten_belegung_kindergartenplaetze"
            v-model="kindergarten.belegungKindergartenplaetze"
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
            id="infrastruktureinrichtung_kindergarten_ueberregionale_kindergartenplaetze"
            v-model="kindergarten.ueberregionaleKindergartenplaetze"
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
            id="infrastruktureinrichtung_kindergarten_integrationsplaetze_kindergarten_ke_plus"
            v-model="kindergarten.integrationsplaetzeKindergartenKePlus"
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
            id="infrastruktureinrichtung_kindergarten_integrationsplaetze_kindergarten"
            v-model="kindergarten.integrationsplaetzeKindergarten"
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
            id="infrastruktureinrichtung_kindergarten_belegung_integrationsplaetze_kindergarten_ke_plus"
            v-model="kindergarten.belegungIntegrationsplaetzeKindergarten"
            label="Belegung Integrationsplätze Kindergarten"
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
        v-model="kindergarten.verteilungKitaplanungsbereiche"
        :art="PlanungsbereichArt.Kitaplanungsbereich"
        bezeichnung="der Kindergartenplätze"
        :eigener-planungsbereich="eigenerKitaplanungsbereich(kindergarten.verortung)"
        :is-editable="isEditable"
        id-prefix="infrastruktureinrichtung_kindergarten_verteilung_kitaplanungsbereiche"
      />
    </field-group-card>
  </div>
</template>

<script setup lang="ts">
import PlatzverteilungComponent from "@/components/infrastruktureinrichtung/PlatzverteilungComponent.vue";
import { PlanungsbereichArt } from "@/stores/PlanungsbereichStore";
import { eigenerKitaplanungsbereich } from "@/utils/Platzverteilung";
import KindergartenModel from "@/types/model/infrastruktureinrichtung/KindergartenModel";
import FieldGroupCard from "@/components/common/FieldGroupCard.vue";
import NumField from "@/components/common/NumField.vue";
import InfrastruktureinrichtungEinrichtungstraegerComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungEinrichtungstraegerComponent.vue";

interface Props {
  isEditable: boolean;
}

withDefaults(defineProps<Props>(), { isEditable: false });
const kindergarten = defineModel<KindergartenModel>({ required: true });
</script>
