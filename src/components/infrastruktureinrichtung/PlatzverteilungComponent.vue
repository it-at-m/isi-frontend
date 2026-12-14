<template>
  <div :id="idPrefix">
    <v-checkbox
      :id="`${idPrefix}_checkbox`"
      :model-value="verteilungAktiv"
      :disabled="!isEditable"
      color="primary"
      density="compact"
      hide-details
      :label="`Verteilung ${bezeichnung} auf mehrere ${artBezeichnung} angeben`"
      @update:model-value="setVerteilungAktiv"
    />
    <template v-if="verteilungAktiv">
      <v-table
        :id="`${idPrefix}_tabelle`"
        density="compact"
        class="platzverteilung-tabelle"
      >
        <thead>
          <tr>
            <th>{{ spaltePlanungsbereich }}</th>
            <th>Verteilung der Plätze</th>
            <th v-if="isEditable" />
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(eintrag, index) in zeilen"
            :key="`${index}-${eintrag.planungsbereich}`"
          >
            <template v-if="index === bearbeiteteZeile">
              <td>
                <v-autocomplete
                  :id="`${idPrefix}_planungsbereich_${index}`"
                  v-model="entwurf.planungsbereich"
                  :items="auswahlMitAktuellenWerten"
                  :loading="auswahlLaedt"
                  :hint="auswahlFehler ? 'Die Liste der Planungsbereiche ist aktuell nicht verfügbar' : undefined"
                  :persistent-hint="auswahlFehler"
                  density="compact"
                  variant="underlined"
                  hide-no-data
                />
              </td>
              <td>
                <num-field
                  :id="`${idPrefix}_anteil_${index}`"
                  v-model="entwurf.anteil"
                  integer
                  :min="1"
                  :max="100"
                  suffix="%"
                  density="compact"
                />
              </td>
              <td class="text-no-wrap">
                <v-btn
                  :id="`${idPrefix}_abbrechen_${index}`"
                  icon="mdi-close"
                  variant="text"
                  size="small"
                  title="Abbrechen"
                  @click="abbrechen"
                />
                <v-btn
                  :id="`${idPrefix}_uebernehmen_${index}`"
                  icon="mdi-content-save"
                  variant="text"
                  size="small"
                  title="Übernehmen"
                  @click="uebernehmen"
                />
              </td>
            </template>
            <template v-else>
              <td :id="`${idPrefix}_planungsbereich_text_${index}`">{{ eintrag.planungsbereich }}</td>
              <td :id="`${idPrefix}_anteil_text_${index}`">{{ eintrag.anteil }} %</td>
              <td
                v-if="isEditable"
                class="text-no-wrap"
              >
                <v-btn
                  :id="`${idPrefix}_bearbeiten_${index}`"
                  icon="mdi-pencil"
                  variant="text"
                  size="small"
                  title="Bearbeiten"
                  :disabled="bearbeiteteZeile !== null"
                  @click="bearbeiten(index)"
                />
                <v-btn
                  :id="`${idPrefix}_loeschen_${index}`"
                  icon="mdi-delete"
                  variant="text"
                  size="small"
                  title="Löschen"
                  :disabled="bearbeiteteZeile !== null"
                  @click="loeschen(index)"
                />
              </td>
            </template>
          </tr>
        </tbody>
      </v-table>
      <div class="d-flex align-center mt-2">
        <v-btn
          v-if="isEditable"
          :id="`${idPrefix}_neue_zeile`"
          color="primary"
          variant="flat"
          prepend-icon="mdi-plus"
          :disabled="bearbeiteteZeile !== null"
          @click="neueZeile"
        >
          Neue Zeile
        </v-btn>
        <v-spacer />
        <span
          :id="`${idPrefix}_summe`"
          :class="summeKorrekt ? '' : 'text-error'"
        >
          Summe: {{ summe }} %
        </span>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
/**
 * ISI2-876: Abweichende Verteilung der Plätze einer Einrichtung auf Kitaplanungsbereiche oder Grundschulsprengel.
 * Ohne Verteilung (leere Liste) gehören alle Plätze zum Planungsbereich der Verortung.
 */
import { computed, onMounted, ref } from "vue";
import _ from "lodash";
import { useToast } from "vue-toastification";
import type { PlatzverteilungEintragDto } from "@/api/api-client/isi-backend";
import NumField from "@/components/common/NumField.vue";
import { useSaveLeave } from "@/composables/SaveLeave";
import {
  PlanungsbereichArt,
  type PlanungsbereichAuswahl,
  usePlanungsbereichStore,
} from "@/stores/PlanungsbereichStore";
import { SUMME_PLATZVERTEILUNG, findFaultInPlatzverteilungEintrag, summeAnteile } from "@/utils/Platzverteilung";

interface Props {
  art: PlanungsbereichArt;
  /** Bezeichnung der verteilten Plätze, z. B. "Hortplätze". */
  bezeichnung: string;
  /** Planungsbereich der Verortung, mit dem die Verteilung beginnt. */
  eigenerPlanungsbereich?: string;
  isEditable?: boolean;
  idPrefix: string;
}

const props = withDefaults(defineProps<Props>(), { isEditable: false, eigenerPlanungsbereich: undefined });
const verteilung = defineModel<PlatzverteilungEintragDto[] | undefined>({ required: true });

const { formChanged } = useSaveLeave();
const toast = useToast();
const planungsbereichStore = usePlanungsbereichStore();

const aktiviertOhneEintrag = ref(false);
const bearbeiteteZeile = ref<number | null>(null);
const neueZeileInBearbeitung = ref(false);
const entwurf = ref<{ planungsbereich?: string; anteil?: number }>({});
const auswahl = ref<PlanungsbereichAuswahl[]>([]);
const auswahlLaedt = ref(false);
const auswahlFehler = ref(false);

const istKita = computed(() => props.art === PlanungsbereichArt.Kitaplanungsbereich);
const artBezeichnung = computed(() => (istKita.value ? "Kitaplanungsbereiche" : "Grundschulsprengel"));
const spaltePlanungsbereich = computed(() => (istKita.value ? "Kitaplanungsbereich" : "Grundschulsprengel"));

/** Die gespeicherten Einträge und während der Neuanlage zusätzlich die neue Zeile. */
const zeilen = computed<Partial<PlatzverteilungEintragDto>[]>(() => {
  const eintraege: Partial<PlatzverteilungEintragDto>[] = [...(verteilung.value ?? [])];
  if (neueZeileInBearbeitung.value) {
    eintraege.push({});
  }
  return eintraege;
});

const verteilungAktiv = computed(() => !_.isEmpty(verteilung.value) || aktiviertOhneEintrag.value);
const summe = computed(() => summeAnteile(verteilung.value));
const summeKorrekt = computed(() => summe.value === SUMME_PLATZVERTEILUNG);

/** Gespeicherte Werte bleiben anzeigbar, auch wenn sie nicht (mehr) in der Liste des Geodaten-EAI stehen. */
const auswahlMitAktuellenWerten = computed<PlanungsbereichAuswahl[]>(() => {
  const vorhanden = new Set(auswahl.value.map((eintrag) => eintrag.value));
  const zusaetzlich = [
    ...(verteilung.value ?? []).map((eintrag) => eintrag.planungsbereich),
    props.eigenerPlanungsbereich,
  ]
    .filter((wert): wert is string => !_.isEmpty(wert) && !vorhanden.has(wert as string))
    .map((wert) => ({ value: wert, title: wert }));
  return [..._.uniqBy(zusaetzlich, "value"), ...auswahl.value];
});

onMounted(() => {
  if (props.isEditable) {
    void ladeAuswahl();
  }
});

async function ladeAuswahl(): Promise<void> {
  auswahlLaedt.value = true;
  try {
    auswahl.value = await planungsbereichStore.ladeAuswahl(props.art);
    auswahlFehler.value = false;
  } catch {
    auswahlFehler.value = true;
  } finally {
    auswahlLaedt.value = false;
  }
}

function setVerteilungAktiv(aktiv: boolean | null): void {
  bearbeiteteZeile.value = null;
  neueZeileInBearbeitung.value = false;
  if (aktiv) {
    aktiviertOhneEintrag.value = true;
    if (_.isEmpty(verteilung.value) && !_.isEmpty(props.eigenerPlanungsbereich)) {
      setVerteilung([{ planungsbereich: props.eigenerPlanungsbereich as string, anteil: SUMME_PLATZVERTEILUNG }]);
    }
  } else {
    aktiviertOhneEintrag.value = false;
    if (!_.isEmpty(verteilung.value)) {
      setVerteilung([]);
    }
  }
}

function neueZeile(): void {
  neueZeileInBearbeitung.value = true;
  bearbeiteteZeile.value = zeilen.value.length - 1;
  entwurf.value = { planungsbereich: undefined, anteil: Math.max(SUMME_PLATZVERTEILUNG - summe.value, 0) || undefined };
}

function bearbeiten(index: number): void {
  const eintrag = (verteilung.value ?? [])[index];
  entwurf.value = { planungsbereich: eintrag.planungsbereich, anteil: eintrag.anteil };
  bearbeiteteZeile.value = index;
}

function abbrechen(): void {
  bearbeiteteZeile.value = null;
  neueZeileInBearbeitung.value = false;
}

function uebernehmen(): void {
  const index = bearbeiteteZeile.value as number;
  const andere = (verteilung.value ?? []).filter((_eintrag, i) => i !== index);
  const fehler = findFaultInPlatzverteilungEintrag(entwurf.value, andere);
  if (!_.isNil(fehler)) {
    toast.error(fehler);
    return;
  }
  const eintrag: PlatzverteilungEintragDto = {
    planungsbereich: _.trim(entwurf.value.planungsbereich),
    anteil: entwurf.value.anteil as number,
  };
  const neu = [...(verteilung.value ?? [])];
  if (neueZeileInBearbeitung.value) {
    neu.push(eintrag);
  } else {
    neu[index] = eintrag;
  }
  neueZeileInBearbeitung.value = false;
  bearbeiteteZeile.value = null;
  setVerteilung(neu);
}

function loeschen(index: number): void {
  aktiviertOhneEintrag.value = true;
  setVerteilung((verteilung.value ?? []).filter((_eintrag, i) => i !== index));
}

function setVerteilung(neu: PlatzverteilungEintragDto[]): void {
  verteilung.value = neu;
  formChanged();
}
</script>

<style scoped>
.platzverteilung-tabelle {
  max-width: 640px;
}
</style>
