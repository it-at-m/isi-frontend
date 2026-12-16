<template>
  <div>
    <infrastruktureinrichtung-einrichtungstraeger-component
      id="infrastruktureinrichtung_einrichtungstraeger_component"
      v-model="hort"
      :is-editable="isEditable"
    />
    <field-group-card card-title="Anzahl Plätze und Belegung">
      <v-row justify="center">
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_hort_gesamtplaetze_nach_be"
            v-model="hort.gesamtplaetzeNachBE"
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
            id="infrastruktureinrichtung_hort_hortplaetze_nach_be"
            v-model="hort.hortplaetzeNachBE"
            label="Hortplätze nach BE"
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
            id="infrastruktureinrichtung_hort_soll_belegung_hortplaetze_ke_plus"
            v-model="hort.sollBelegungHortplaetzeKePlus"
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
            id="infrastruktureinrichtung_hort_soll_belegung_hortplaetze"
            v-model="hort.sollBelegungHortplaetze"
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
            id="infrastruktureinrichtung_hort_belegung_hortplaetze"
            v-model="hort.belegungHortplaetze"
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
            id="infrastruktureinrichtung_hort_ueberregionale_hortplaetze"
            v-model="hort.ueberregionaleHortplaetze"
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
            id="infrastruktureinrichtung_hort_integrationsplaetze_hort_ke_plus"
            v-model="hort.integrationsplaetzeHortKePlus"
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
            id="infrastruktureinrichtung_hort_integrationsplaetze_hort"
            v-model="hort.integrationsplaetzeHort"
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
            id="infrastruktureinrichtung_hort_belegung_integrationsplaetze_hort"
            v-model="hort.belegungIntegrationsplaetzeKinderkrippe"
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
  </div>
</template>

<script setup lang="ts">
import HortModel from "@/types/model/infrastruktureinrichtung/HortModel";
import FieldGroupCard from "@/components/common/FieldGroupCard.vue";
import NumField from "@/components/common/NumField.vue";
import InfrastruktureinrichtungEinrichtungstraegerComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungEinrichtungstraegerComponent.vue";

interface Props {
  isEditable: boolean;
}

withDefaults(defineProps<Props>(), { isEditable: false });
const hort = defineModel<HortModel>({ required: true });
</script>
