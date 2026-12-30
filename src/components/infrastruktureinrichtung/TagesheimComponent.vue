<template>
  <div>
    <infrastruktureinrichtung-einrichtungstraeger-component
      id="infrastruktureinrichtung_einrichtungstraeger_component"
      v-model="tagesheim"
      :is-editable="props.isEditable"
    />
    <field-group-card card-title="Anzahl Plätze und Belegung">
      <v-row justify="center">
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_tagesheim_gesamtplaetze_nach_be"
            v-model="tagesheim.gesamtplaetzeNachBE"
            label="Gesamtplätze nach BE"
            integer
            :readonly="!props.isEditable"
            :class="props.isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_tagesheim_tagesheimplaetze_nach_be"
            v-model="tagesheim.tagesheimplaetzeNachBE"
            label="Tagesheimplätze nach BE"
            integer
            :readonly="!props.isEditable"
            :class="props.isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
      </v-row>
      <v-row justify="center">
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_tagesheim_soll_belegung_tagesheimplaetze_ke_plus"
            v-model="tagesheim.sollBelegungTagesheimplaetzeKePlus"
            label="Soll-Belegung Tagesheimplätze lt. ke+"
            integer
            :readonly="!props.isEditable"
            :class="props.isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_tagesheim_soll_belegung_tagesheimplaetze"
            v-model="tagesheim.sollBelegungTagesheimplaetze"
            label="Soll-Belegung Tagesheimplätze"
            integer
            :readonly="!props.isEditable"
            :class="props.isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
      </v-row>
      <v-row justify="center">
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_tagesheim_belegung_tagesheimplaetze"
            v-model="tagesheim.belegungTagesheimplaetze"
            label="Belegung Tagesheimplätze"
            integer
            :readonly="!props.isEditable"
            :class="props.isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_tagesheim_ueberregionale_tagesheimplaetze"
            v-model="tagesheim.ueberregionaleTagesheimplaetze"
            label="Überregionale Tagesheimplätze"
            integer
            :readonly="!props.isEditable"
            :class="props.isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
      </v-row>
      <v-row justify="center">
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_tagesheim_integrationsplaetze_tagesheim_ke_plus"
            v-model="tagesheim.integrationsplaetzeTagesheimKePlus"
            label="Integrationsplätze Tagesheim lt. ke+"
            integer
            :readonly="!props.isEditable"
            :class="props.isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_tagesheim_integrationsplaetze_tagesheim"
            v-model="tagesheim.integrationsplaetzeTagesheim"
            label="Integrationsplätze Tagesheim"
            integer
            :readonly="!props.isEditable"
            :class="props.isEditable ? '' : 'text-grey-lighten-1'"
          />
        </v-col>
      </v-row>
      <v-row justify="center">
        <v-col
          cols="12"
          md="6"
        >
          <num-field
            id="infrastruktureinrichtung_tagesheim_belegung_integrationsplaetze_tagesheim"
            v-model="tagesheim.belegungIntegrationsplaetzeTagesheim"
            label="Belegung Integrationsplätze Tagesheim"
            integer
            :readonly="!props.isEditable"
            :class="props.isEditable ? '' : 'text-grey-lighten-1'"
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
import type TagesheimModel from "@/types/model/infrastruktureinrichtung/TagesheimModel";
import FieldGroupCard from "@/components/common/FieldGroupCard.vue";
import NumField from "@/components/common/NumField.vue";
import InfrastruktureinrichtungEinrichtungstraegerComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungEinrichtungstraegerComponent.vue";

interface Props {
  isEditable: boolean;
}

const props = withDefaults(defineProps<Props>(), { isEditable: false });
const tagesheim = defineModel<TagesheimModel>({ required: true });
</script>
