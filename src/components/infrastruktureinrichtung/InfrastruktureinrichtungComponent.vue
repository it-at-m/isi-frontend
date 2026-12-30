<template>
  <div>
    <infrastruktureinrichtung-name-component
      id="infrastruktureinrichtung_name_component"
      v-model="infrastruktureinrichtung"
      :is-editable="props.isEditable"
    />
    <adresse-component
      id="infrastruktureinrichtung_adresse_component"
      v-model="infrastruktureinrichtung.adresse"
      :is-editable="props.isEditable"
    />
    <infrastruktureinrichtung-verortung
      v-model="infrastruktureinrichtung.verortung"
      :adresse="infrastruktureinrichtung.adresse"
      :is-editable="props.isEditable"
      @form-changed="formChanged"
    />
    <field-group-card>
      <v-row justify="center">
        <v-col
          cols="12"
          md="6"
        >
          <infrastruktureinrichtung-status-component
            id="infrastruktureinrichtung_status_component"
            v-model="infrastruktureinrichtung"
            :is-editable="props.isEditable"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <infrastruktureinrichtung-anlass-planung-component
            id="infrastruktureinrichtung_anlass_planung_component"
            v-model="infrastruktureinrichtung"
            :is-editable="props.isEditable"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <infrastruktureinrichtung-fertigstellungsjahr-component
            id="infrastruktureinrichtung_fertigstellungsjahr_component"
            v-model="infrastruktureinrichtung"
            :is-editable="props.isEditable"
          />
        </v-col>
        <v-col
          v-if="fertigstellungsmonatVisible"
          cols="12"
          md="6"
        >
          <infrastruktureinrichtung-fertigstellungsmonat-component
            id="infrastruktureinrichtung_fertigstellungsmonat_component"
            v-model="infrastruktureinrichtung"
            :is-editable="props.isEditable"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <infrastruktureinrichtung-vorhaben-component
            id="infrastruktureinrichtung_bauvorhaben_component"
            v-model="infrastruktureinrichtung"
            :is-editable="props.isEditable"
          />
        </v-col>
        <v-col
          v-if="kibigWebIdVisible"
          cols="12"
          md="6"
        >
          <infrastruktureinrichtung-kibig-web-id-component
            id="infrastruktureinrichtung_kibig_web_id_component"
            v-model="infrastruktureinrichtung"
            :is-editable="props.isEditable"
          />
        </v-col>
      </v-row>
      <v-row justify="center">
        <v-col
          v-if="sobonRelevantVisible"
          cols="12"
          md="6"
        >
          <infrastruktureinrichtung-sobon-relevant-component
            id="infrastruktureinrichtung_sobon_relevant_component"
            v-model="infrastruktureinrichtung"
            :is-editable="props.isEditable"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
        </v-col>
      </v-row>
      <v-row justify="start">
        <v-col
          v-if="muenchnerKitafoerderungVisible"
          cols="12"
          md="3"
        >
          <infrastruktureinrichtung-muenchner-kitafoerderung-component
            id="infrastruktureinrichtung_muenchner_kitafoerderung_component"
            v-model="infrastruktureinrichtung"
            :is-editable="props.isEditable"
          />
        </v-col>
        <v-col
          v-if="miniKitaVisible"
          cols="12"
          md="3"
        >
          <infrastruktureinrichtung-mini-kita-component
            id="infrastruktureinrichtung_mini_kita_component"
            v-model="infrastruktureinrichtung"
            :is-editable="props.isEditable"
          />
        </v-col>
        <v-col
          v-if="integrationseinrichtungVisible"
          cols="12"
          md="3"
        >
          <infrastruktureinrichtung-integrationseinrichtung-component
            id="infrastruktureinrichtung_integrationseinrichtung_component"
            v-model="infrastruktureinrichtung"
            :is-editable="props.isEditable"
          />
        </v-col>
        <v-col
          v-if="kitzVisible"
          cols="12"
          md="3"
        >
          <infrastruktureinrichtung-kitz-component
            id="infrastruktureinrichtung_kitz_component"
            v-model="infrastruktureinrichtung"
            :is-editable="props.isEditable"
          />
        </v-col>
        <v-col
          v-if="regionalhortVisible"
          cols="12"
          md="3"
        >
          <infrastruktureinrichtung-regionalhort-component
            id="infrastruktureinrichtung_regionalhort_component"
            v-model="infrastruktureinrichtung"
            :is-editable="props.isEditable"
          />
        </v-col>
        <!-- Auffüllen mit zusätzlichen leeren Spalten, damit die Checkboxen linksbündig angeordnet sind -->
        <v-col
          v-if="fillerMd > 0"
          cols="12"
          :md="fillerMd"
        />
      </v-row>
      <v-row justify="center">
        <v-col
          v-if="einrichtungstraegerVisible"
          cols="12"
          md="12"
        >
          <einrichtungstraeger-component
            v-model="infrastruktureinrichtung"
            :einrichtungstraeger-list="einrichtungstraegerList"
            :is-einrichtungstraeger-required="isEinrichtungstraegerRequired"
            :is-editable="props.isEditable"
          />
        </v-col>
      </v-row>
    </field-group-card>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import InfrastruktureinrichtungModel from "@/types/model/infrastruktureinrichtung/InfrastruktureinrichtungModel";
import FieldGroupCard from "@/components/common/FieldGroupCard.vue";
import InfrastruktureinrichtungNameComponent from "./InfrastruktureinrichtungNameComponent.vue";
import InfrastruktureinrichtungStatusComponent from "./InfrastruktureinrichtungStatusComponent.vue";
import InfrastruktureinrichtungAnlassPlanungComponent from "./InfrastruktureinrichtungAnlassPlanungComponent.vue";
import InfrastruktureinrichtungFertigstellungsjahrComponent from "./InfrastruktureinrichtungFertigstellungsjahrComponent.vue";
import InfrastruktureinrichtungFertigstellungsmonatComponent from "./InfrastruktureinrichtungFertigstellungsmonatComponent.vue";
import InfrastruktureinrichtungVorhabenComponent from "./InfrastruktureinrichtungVorhabenComponent.vue";
import AdresseComponent from "@/components/common/AdresseComponent.vue";
import InfrastruktureinrichtungVerortung from "./InfrastruktureinrichtungVerortung.vue";
import { useSaveLeave } from "@/composables/SaveLeave";
import { useLookupStore } from "@/stores/LookupStore";
import { InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum } from "@/api/api-client/isi-backend";
import InfrastruktureinrichtungSobonRelevantComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungSobonRelevantComponent.vue";
import InfrastruktureinrichtungMuenchnerKitafoerderungComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungMuenchnerKitafoerderungComponent.vue";
import InfrastruktureinrichtungKibigWebIdComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungKibigWebIdComponent.vue";
import InfrastruktureinrichtungMiniKitaComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungMiniKitaComponent.vue";
import InfrastruktureinrichtungKitzComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungKitzComponent.vue";
import InfrastruktureinrichtungIntegrationseinrichtungComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungIntegrationseinrichtungComponent.vue";
import InfrastruktureinrichtungRegionalhortComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungRegionalhortComponent.vue";
import EinrichtungstraegerComponent from "@/components/infrastruktureinrichtung/EinrichtungstraegerComponent.vue";
interface Props {
  isEditable?: boolean;
}

const { formChanged } = useSaveLeave();
const lookupStore = useLookupStore();
const props = withDefaults(defineProps<Props>(), {
  isEditable: false,
});
const infrastruktureinrichtung = defineModel<InfrastruktureinrichtungModel>({ required: true });

const isEinrichtungstraegerRequired = false;
const einrichtungstraegerList = computed(() => lookupStore.einrichtungstraeger);
const isKinderkrippeOrKindergartenOrHausFuerKinder = computed(
  () =>
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
      InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Kinderkrippe ||
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
      InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Kindergarten ||
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
      InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.HausFuerKinder,
);
const isKinderkrippeOrKindergartenOrHausFuerKinderHort = computed(
  () =>
    isKinderkrippeOrKindergartenOrHausFuerKinder.value ||
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
      InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Hort,
);
const isKinderkrippeOrKindergartenOrHausFuerKinderHortTagesheim = computed(
  () =>
    isKinderkrippeOrKindergartenOrHausFuerKinderHort.value ||
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
      InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Tagesheim,
);
const kitzVisible = computed(
  () =>
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
    InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.HausFuerKinder,
);
const regionalhortVisible = computed(
  () =>
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
    InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Hort,
);
const einrichtungstraegerVisible = computed(() => !isKinderkrippeOrKindergartenOrHausFuerKinderHortTagesheim.value);
const fertigstellungsmonatVisible = isKinderkrippeOrKindergartenOrHausFuerKinderHortTagesheim;
const sobonRelevantVisible = isKinderkrippeOrKindergartenOrHausFuerKinderHort;
const muenchnerKitafoerderungVisible = isKinderkrippeOrKindergartenOrHausFuerKinderHort;
const kibigWebIdVisible = isKinderkrippeOrKindergartenOrHausFuerKinderHortTagesheim;
const miniKitaVisible = isKinderkrippeOrKindergartenOrHausFuerKinder;
const integrationseinrichtungVisible = isKinderkrippeOrKindergartenOrHausFuerKinderHortTagesheim;

const anzahlCheckboxSpalten = computed(() => {
  return [
    muenchnerKitafoerderungVisible.value,
    miniKitaVisible.value,
    integrationseinrichtungVisible.value,
    kitzVisible.value,
    regionalhortVisible.value,
  ].filter(Boolean).length;
});

const fillerMd = computed(() => {
  return Math.max(0, 12 - anzahlCheckboxSpalten.value * 3);
});
</script>
