import type { PlatzverteilungEintragDto, VerortungPointDto } from "@/api/api-client/isi-backend";
import _ from "lodash";

/**
 * ISI2-876: Abweichende Verteilung der Plätze einer Einrichtung auf Kitaplanungsbereiche oder Grundschulsprengel.
 * Eine leere Liste bedeutet: alle Plätze gehören zum Planungsbereich der Verortung.
 */
export const SUMME_PLATZVERTEILUNG = 100;

export function summeAnteile(verteilung: PlatzverteilungEintragDto[] | undefined): number {
  return _.sumBy(verteilung ?? [], (eintrag) => (_.isFinite(eintrag.anteil) ? eintrag.anteil : 0));
}

/**
 * Prüft einen einzelnen Eintrag, bevor er in die Verteilung übernommen wird.
 *
 * @param eintrag der zu prüfende Eintrag.
 * @param andere die übrigen Einträge der Verteilung (ohne den geprüften Eintrag).
 * @returns eine Fehlermeldung oder null.
 */
export function findFaultInPlatzverteilungEintrag(
  eintrag: Partial<PlatzverteilungEintragDto>,
  andere: PlatzverteilungEintragDto[],
): string | null {
  const planungsbereich = _.trim(eintrag.planungsbereich ?? "");
  if (_.isEmpty(planungsbereich)) {
    return "Bitte einen Planungsbereich auswählen";
  }
  if (!_.isInteger(eintrag.anteil) || (eintrag.anteil as number) < 1 || (eintrag.anteil as number) > 100) {
    return "Der Anteil muss eine ganze Zahl zwischen 1 und 100 sein";
  }
  if (andere.some((anderer) => _.trim(anderer.planungsbereich) === planungsbereich)) {
    return `Der Planungsbereich ${planungsbereich} ist bereits in der Verteilung enthalten`;
  }
  return null;
}

/**
 * Prüft die gesamte Verteilung vor dem Speichern.
 *
 * @param verteilung die Verteilung der Plätze.
 * @param bezeichnung Bezeichnung der verteilten Plätze für die Fehlermeldung, z. B. "Hortplätze".
 * @returns eine Fehlermeldung oder null.
 */
export function findFaultInPlatzverteilung(
  verteilung: PlatzverteilungEintragDto[] | undefined,
  bezeichnung: string,
): string | null {
  if (_.isEmpty(verteilung)) {
    return null;
  }
  const eintraege = verteilung as PlatzverteilungEintragDto[];
  for (let index = 0; index < eintraege.length; index++) {
    const fehler = findFaultInPlatzverteilungEintrag(eintraege[index], eintraege.slice(0, index));
    if (!_.isNil(fehler)) {
      return `Verteilung der ${bezeichnung}: ${fehler}`;
    }
  }
  const summe = summeAnteile(eintraege);
  if (summe !== SUMME_PLATZVERTEILUNG) {
    return `Verteilung der ${bezeichnung}: Die Anteile ergeben ${summe} % statt ${SUMME_PLATZVERTEILUNG} %`;
  }
  return null;
}

/**
 * @returns den ersten Kitaplanungsbereich der Verortung, wie ihn auch das Reporting ohne Verteilung verwendet.
 */
export function eigenerKitaplanungsbereich(verortung: VerortungPointDto | undefined): string | undefined {
  return Array.from(verortung?.kitaplanungsbereiche ?? [])[0]?.kitaPlbT ?? undefined;
}

/**
 * @returns den ersten Grundschulsprengel der Verortung, wie ihn auch das Reporting ohne Verteilung verwendet.
 */
export function eigenerGrundschulsprengel(verortung: VerortungPointDto | undefined): string | undefined {
  const nummer = Array.from(verortung?.grundschulsprengel ?? [])[0]?.nummer;
  return _.isNil(nummer) ? undefined : String(nummer);
}
