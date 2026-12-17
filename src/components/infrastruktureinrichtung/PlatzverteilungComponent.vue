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
            v-for="(eintrag, index) in eintraege"
            :key="index"
          >
            <template v-if="isEditable">
              <td>
                <v-autocomplete
                  :id="`${idPrefix}_planungsbereich_${index}`"
                  :model-value="eintrag.planungsbereich || null"
                  :aria-label="`${spaltePlanungsbereich}, Zeile ${index + 1}`"
                  :items="auswahlMitAktuellenWerten"
                  :loading="auswahlLaedt"
                  :rules="planungsbereichRules(index)"
                  :hint="auswahlFehler ? 'Die Liste der Planungsbereiche ist aktuell nicht verfügbar' : undefined"
                  :persistent-hint="auswahlFehler"
                  density="compact"
                  variant="underlined"
                  hide-no-data
                  @update:model-value="(wert: string | null) => setPlanungsbereich(index, wert)"
                />
              </td>
              <td>
                <num-field
                  :id="`${idPrefix}_anteil_${index}`"
                  :model-value="eintrag.anteil"
                  :aria-label="`Verteilung der Plätze in Prozent, Zeile ${index + 1}`"
                  integer
                  required
                  :min="1"
                  :max="100"
                  :rules="anteilRules(index)"
                  suffix="%"
                  density="compact"
                  @update:model-value="(wert: number | undefined) => setAnteil(index, wert)"
                />
              </td>
              <td class="text-no-wrap">
                <v-btn
                  :id="`${idPrefix}_loeschen_${index}`"
                  icon="mdi-delete"
                  variant="text"
                  size="small"
                  title="Löschen"
                  @click="loeschen(index)"
                />
              </td>
            </template>
            <template v-else>
              <td :id="`${idPrefix}_planungsbereich_text_${index}`">{{ eintrag.planungsbereich }}</td>
              <td :id="`${idPrefix}_anteil_text_${index}`">{{ eintrag.anteil }} %</td>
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
          @click="neueZeile"
        >
          Neue Zeile
        </v-btn>
        <v-spacer />
        <span
          :id="`${idPrefix}_summe`"
          :class="summeKorrekt ? '' : 'text-error'"
        >
          Summe: {{ summe }} %{{ summeKorrekt ? "" : ` (muss ${SUMME_PLATZVERTEILUNG} % ergeben)` }}
        </span>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
/**
 * ISI2-876: Abweichende Verteilung der Plätze einer Einrichtung auf Kitaplanungsbereiche oder Grundschulsprengel.
 * Ohne Verteilung (leere Liste) gehören alle Plätze zum Planungsbereich der Verortung.
 *
 * Die Zeilen sind direkt bearbeitbar. Gespeichert wird die Verteilung mit der Einrichtung.
 */
import { computed, onMounted, ref } from "vue";
import _ from "lodash";
import type { PlatzverteilungEintragDto } from "@/api/api-client/isi-backend";
import NumField from "@/components/common/NumField.vue";
import { useSaveLeave } from "@/composables/SaveLeave";
import {
  PlanungsbereichArt,
  type PlanungsbereichAuswahl,
  usePlanungsbereichStore,
} from "@/stores/PlanungsbereichStore";
import { type Rule, pflichtfeld } from "@/utils/FieldValidationRules";
import { SUMME_PLATZVERTEILUNG, summeAnteile } from "@/utils/Platzverteilung";

interface Props {
  art: PlanungsbereichArt;
  /** Bezeichnung der verteilten Plätze, z. B. "der Hortplätze". */
  bezeichnung: string;
  /** Planungsbereich der Verortung, mit dem die Verteilung beginnt. */
  eigenerPlanungsbereich?: string;
  isEditable?: boolean;
  idPrefix: string;
}

const props = withDefaults(defineProps<Props>(), { isEditable: false, eigenerPlanungsbereich: undefined });
const verteilung = defineModel<PlatzverteilungEintragDto[] | undefined>({ required: true });

const { formChanged } = useSaveLeave();
const planungsbereichStore = usePlanungsbereichStore();

const aktiviertOhneEintrag = ref(false);
const auswahl = ref<PlanungsbereichAuswahl[]>([]);
const auswahlLaedt = ref(false);
const auswahlFehler = ref(false);

const istKita = computed(() => props.art === PlanungsbereichArt.Kitaplanungsbereich);
const artBezeichnung = computed(() => (istKita.value ? "Kitaplanungsbereiche" : "Grundschulsprengel"));
const spaltePlanungsbereich = computed(() => (istKita.value ? "Kitaplanungsbereich" : "Grundschulsprengel"));

const eintraege = computed<PlatzverteilungEintragDto[]>(() => verteilung.value ?? []);
const verteilungAktiv = computed(() => !_.isEmpty(verteilung.value) || aktiviertOhneEintrag.value);
const summe = computed(() => summeAnteile(verteilung.value));
const summeKorrekt = computed(() => summe.value === SUMME_PLATZVERTEILUNG);

/** Gespeicherte Werte bleiben anzeigbar, auch wenn sie nicht (mehr) in der Liste des Geodaten-EAI stehen. */
const auswahlMitAktuellenWerten = computed<PlanungsbereichAuswahl[]>(() => {
  const vorhanden = new Set(auswahl.value.map((eintrag) => eintrag.value));
  const zusaetzlich = [...eintraege.value.map((eintrag) => eintrag.planungsbereich), props.eigenerPlanungsbereich]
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

function planungsbereichRules(index: number): Rule[] {
  return [
    pflichtfeld,
    (wert) =>
      _.isEmpty(_.trim(wert ?? "")) ||
      !eintraege.value.some(
        (anderer, i) => i !== index && _.trim(anderer.planungsbereich) === _.trim(wert as string),
      ) ||
      "Bereits in der Verteilung enthalten",
  ];
}

/** Die Summe wird nur an der letzten Zeile geprüft, damit der Hinweis nicht in jeder Zeile steht. */
function anteilRules(index: number): Rule[] {
  if (index !== eintraege.value.length - 1) {
    return [];
  }
  return [() => summeKorrekt.value || `Die Summe muss ${SUMME_PLATZVERTEILUNG} % ergeben`];
}

function setVerteilungAktiv(aktiv: boolean | null): void {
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

/** Neue Zeile ohne Planungsbereich, vorbelegt mit dem noch fehlenden Anteil. */
function neueZeile(): void {
  const rest = Math.max(SUMME_PLATZVERTEILUNG - summe.value, 0);
  setVerteilung([...eintraege.value, { planungsbereich: "", anteil: (rest || undefined) as number }]);
}

function setPlanungsbereich(index: number, wert: string | null): void {
  aendereEintrag(index, { planungsbereich: _.trim(wert ?? "") });
}

function setAnteil(index: number, wert: number | undefined): void {
  if (eintraege.value[index]?.anteil !== wert) {
    aendereEintrag(index, { anteil: (wert ?? undefined) as number });
  }
}

function aendereEintrag(index: number, aenderung: Partial<PlatzverteilungEintragDto>): void {
  setVerteilung(eintraege.value.map((eintrag, i) => (i === index ? { ...eintrag, ...aenderung } : eintrag)));
}

function loeschen(index: number): void {
  aktiviertOhneEintrag.value = true;
  setVerteilung(eintraege.value.filter((_eintrag, i) => i !== index));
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
