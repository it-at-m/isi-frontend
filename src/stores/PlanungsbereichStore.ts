import { defineStore } from "pinia";
import {
  ControllerFrListenAllerGebieteEinesLayersApi as ListenApi,
  type GrundschulsprengelDto,
  type KitaplanungsbereichDto,
} from "@/api/api-client/isi-geodata-eai";
import RequestUtils from "@/utils/RequestUtils";

/**
 * ISI2-876: Auswahllisten aller Kitaplanungsbereiche und Grundschulsprengel aus dem Geodaten-EAI.
 * Die Listen ändern sich selten und werden deshalb nur einmal je Sitzung geladen.
 */
export enum PlanungsbereichArt {
  Kitaplanungsbereich = "KITAPLANUNGSBEREICH",
  Grundschulsprengel = "GRUNDSCHULSPRENGEL",
}

export interface PlanungsbereichAuswahl {
  value: string;
  title: string;
}

interface State {
  auswahl: Record<PlanungsbereichArt, PlanungsbereichAuswahl[] | undefined>;
}

// Prävention für den Fall, dass noch keine Session zum Geodaten-EAI aufgebaut ist (wie in GeodataEaiApi).
const MAX_VERSUCHE = 3;

const laufendeAnfragen = new Map<PlanungsbereichArt, Promise<PlanungsbereichAuswahl[]>>();

function kitaplanungsbereicheZuAuswahl(bereiche: KitaplanungsbereichDto[]): PlanungsbereichAuswahl[] {
  return bereiche
    .filter((bereich) => !!bereich.kitaPlbT)
    .map((bereich) => ({ value: bereich.kitaPlbT as string, title: bereich.kitaPlbT as string }));
}

function grundschulsprengelZuAuswahl(sprengel: GrundschulsprengelDto[]): PlanungsbereichAuswahl[] {
  return sprengel
    .filter((eintrag) => eintrag.schulnummer !== undefined && eintrag.schulnummer !== null)
    .map((eintrag) => {
      const nummer = String(eintrag.schulnummer);
      return { value: nummer, title: eintrag.verbundname ? `${nummer} – ${eintrag.verbundname}` : nummer };
    });
}

async function lade(art: PlanungsbereichArt): Promise<PlanungsbereichAuswahl[]> {
  const api = new ListenApi(RequestUtils.getBasicFetchConfigurationForGeodataEai());
  for (let versuch = 1; ; versuch++) {
    try {
      return art === PlanungsbereichArt.Kitaplanungsbereich
        ? kitaplanungsbereicheZuAuswahl(await api.getAlleKitaplanungsbereiche(RequestUtils.getGETConfig()))
        : grundschulsprengelZuAuswahl(await api.getAlleGrundschulsprengel(RequestUtils.getGETConfig()));
    } catch (error) {
      if (versuch >= MAX_VERSUCHE) {
        throw error;
      }
    }
  }
}

export const usePlanungsbereichStore = defineStore("planungsbereich", {
  state: () =>
    ({
      auswahl: {
        [PlanungsbereichArt.Kitaplanungsbereich]: undefined,
        [PlanungsbereichArt.Grundschulsprengel]: undefined,
      },
    }) as State,
  actions: {
    /**
     * Lädt die Auswahlliste einer Art, falls sie noch nicht geladen ist. Gleichzeitige Aufrufe teilen sich eine Anfrage.
     *
     * @throws den Fehler der letzten Anfrage, wenn der Geodaten-EAI nicht antwortet.
     */
    async ladeAuswahl(art: PlanungsbereichArt): Promise<PlanungsbereichAuswahl[]> {
      const geladen = this.auswahl[art];
      if (geladen) {
        return geladen;
      }
      let anfrage = laufendeAnfragen.get(art);
      if (!anfrage) {
        anfrage = lade(art).finally(() => laufendeAnfragen.delete(art));
        laufendeAnfragen.set(art, anfrage);
      }
      const auswahl = await anfrage;
      this.auswahl[art] = auswahl;
      return auswahl;
    },
  },
});
