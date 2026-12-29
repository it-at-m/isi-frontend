import BaurateModel from "@/types/model/bauraten/BaurateModel";
import {
  findFaultInAbfrageForEntwurf,
  findFaultInAbfrageForSave,
  findFaultInBaurate,
  findFaultInBauleitplanverfahrenForSave,
  findFaultInHausFuerKinderForSave,
  findFaultInTagesheimForSave,
} from "@/utils/Validators";
import {
  BaugenehmigungsverfahrenDtoVerfahrensstandEnum,
  InfrastruktureinrichtungDtoAnlassPlanungEnum,
  InfrastruktureinrichtungDtoStatusEnum,
  StatusAbfrage,
  TagesheimDtoEinrichtungstraegerEnum,
  UncertainBoolean,
} from "@/api/api-client/isi-backend";
import type BaugenehmigungsverfahrenModel from "@/types/model/abfrage/BaugenehmigungsverfahrenModel";
import moment from "moment";
import type BauleitplanverfahrenModel from "@/types/model/abfrage/BauleitplanverfahrenModel";
import {
  createAbfragevarianteBauleitplanverfahrenDto,
  createBauabschnittDto,
  createBaugenehmigungsverfahrenDto,
  createBauleitplanverfahrenDto,
  createHausFuerKinderDto,
  createTagesheimDto,
} from "@/utils/Factories";

import { setActivePinia } from "pinia";
import { createTestingPinia } from "@pinia/testing";
import { beforeEach, describe, it, expect, vi } from "vitest";
import { useLookupStore } from "@/stores/LookupStore";

beforeEach(() => {
  setActivePinia(createTestingPinia({ createSpy: vi.fn }));
  const lookupStore = useLookupStore();
  lookupStore.anlassPlanungTagesheim = [
    { key: InfrastruktureinrichtungDtoAnlassPlanungEnum.Unspecified, value: "UNSPECIFIED" },
    { key: InfrastruktureinrichtungDtoAnlassPlanungEnum.Bauprogramm, value: "Bauprogramm" },
    {
      key: InfrastruktureinrichtungDtoAnlassPlanungEnum.NeueEinrichtungPrivaterTraeger,
      value: "Neue Einrichtung privater Träger",
    },
    {
      key: InfrastruktureinrichtungDtoAnlassPlanungEnum.ReduzierungPlaetzeBeiBestandseinrichtung,
      value: "Reduzierung Plätze bei Bestandseinrichtung",
    },
    {
      key: InfrastruktureinrichtungDtoAnlassPlanungEnum.ErweiterungBestehenderEinrichtung,
      value: "Erweiterung bestehender Einrichtung",
    },
    { key: InfrastruktureinrichtungDtoAnlassPlanungEnum.Schliessung, value: "Schließung" },
  ];
});

const MORGEN = moment().add(1, "day").startOf("day").toDate();
const HEUTE = moment().startOf("day").toDate();

/**
 * Entwurf mit den zum Speichern erforderlichen Angaben: Name, SoBoN-relevant und Bearbeitungsfrist.
 */
function createEntwurf(): BauleitplanverfahrenModel {
  return {
    ...createBauleitplanverfahrenDto(),
    name: "Entwurf",
    sobonRelevant: UncertainBoolean.False,
    fristBearbeitung: MORGEN,
  } as BauleitplanverfahrenModel;
}

/**
 * Baugenehmigungsverfahren, bei dem bis zur Prüfung der Bearbeitungsfrist alle Angaben gesetzt sind.
 */
function createBaugenehmigungsverfahren(fristBearbeitung: Date, statusAbfrage: StatusAbfrage) {
  return {
    ...createBaugenehmigungsverfahrenDto(),
    name: "Baugenehmigungsverfahren",
    statusAbfrage,
    adresse: { angabeLageErgaenzendeAdressinformation: "Lage" },
    verfahrensstand: BaugenehmigungsverfahrenDtoVerfahrensstandEnum.VorbereitungFruehzeitigeBeteiligung,
    fristBearbeitung,
  } as BaugenehmigungsverfahrenModel;
}

const ENTWEDER_ODER_FEHLERMELDUNG =
  "Bitte 'Start 4.2-Verfahren' angeben oder 'Datum unbekannt / nicht zutreffend' ankreuzen";

describe("Validators Test", () => {
  it("should findFaultInAbfrageForEntwurf allow Entwurf without Pflichtangaben", () => {
    const entwurf = createEntwurf();
    expect(findFaultInAbfrageForEntwurf(entwurf)).toBeNull();

    // Abfragevariante ohne Pflichtangaben
    entwurf.abfragevariantenBauleitplanverfahren?.push(createAbfragevarianteBauleitplanverfahrenDto());
    expect(findFaultInAbfrageForEntwurf(entwurf)).toBeNull();

    // Die Pflichtangaben werden weiterhin vor dem Statusübergang geprüft
    expect(findFaultInAbfrageForSave(entwurf)).not.toBeNull();
  });

  it("should findFaultInAbfrageForEntwurf require Name der Abfrage", () => {
    const entwurf = createEntwurf();
    entwurf.name = "  ";
    expect(findFaultInAbfrageForEntwurf(entwurf)).toBe("Der Name der Abfrage ist anzugeben.");

    entwurf.name = "a".repeat(71);
    expect(findFaultInAbfrageForEntwurf(entwurf)).toBe("Der Name der Abfrage ist zu lang.");
  });

  it("should findFaultInAbfrageForEntwurf require SoBoN-relevant und Bearbeitungsfrist", () => {
    const entwurf = createEntwurf();
    entwurf.sobonRelevant = UncertainBoolean.Unspecified;
    expect(findFaultInAbfrageForEntwurf(entwurf)).toBe("Bitte angeben ob die Abfrage SoBoN-relevant ist");

    entwurf.sobonRelevant = undefined;
    expect(findFaultInAbfrageForEntwurf(entwurf)).toBe("Bitte angeben ob die Abfrage SoBoN-relevant ist");

    entwurf.sobonRelevant = UncertainBoolean.True;
    entwurf.fristBearbeitung = new Date(0);
    expect(findFaultInAbfrageForEntwurf(entwurf)).toBe(
      "Bearbeitungsfrist nicht angegeben oder nicht im Format TT.MM.JJJJ",
    );
  });

  it("should findFaultInAbfrageForEntwurf not require SoBoN-relevant for Baugenehmigungsverfahren", () => {
    const entwurf = { ...createBaugenehmigungsverfahrenDto(), name: "Entwurf" } as BaugenehmigungsverfahrenModel;
    expect(findFaultInAbfrageForEntwurf(entwurf)).toBe(
      "Bearbeitungsfrist nicht angegeben oder nicht im Format TT.MM.JJJJ",
    );

    entwurf.fristBearbeitung = MORGEN;
    expect(findFaultInAbfrageForEntwurf(entwurf)).toBeNull();
  });

  it("should findFaultInAbfrageForSave require Bearbeitungsfrist in der Zukunft bei der Freigabe", () => {
    const fehlermeldung = "Die Bearbeitungsfrist muss in der Zukunft liegen";
    expect(findFaultInAbfrageForSave(createBaugenehmigungsverfahren(HEUTE, StatusAbfrage.Angelegt))).toBe(
      fehlermeldung,
    );
    expect(findFaultInAbfrageForSave(createBaugenehmigungsverfahren(MORGEN, StatusAbfrage.Angelegt))).not.toBe(
      fehlermeldung,
    );
    // Nach der Freigabe darf die Bearbeitungsfrist überschritten sein
    expect(findFaultInAbfrageForSave(createBaugenehmigungsverfahren(HEUTE, StatusAbfrage.StartBearbeitung))).not.toBe(
      fehlermeldung,
    );
  });

  it("should findFaultInAbfrageForEntwurf allow at most five Abfragevarianten", () => {
    const entwurf = createEntwurf();
    entwurf.abfragevariantenBauleitplanverfahren = Array.from({ length: 6 }, () =>
      createAbfragevarianteBauleitplanverfahrenDto(),
    );
    expect(findFaultInAbfrageForEntwurf(entwurf)).toBe(
      "Die Abfrageerstellung kann maximal fünf Abfragevarianten erstellen.",
    );
  });

  it("should findFaultInAbfrageForEntwurf check Bauabschnitte", () => {
    const entwurf = createEntwurf();
    const abfragevariante = createAbfragevarianteBauleitplanverfahrenDto();
    abfragevariante.bauabschnitte = [{ ...createBauabschnittDto(), bezeichnung: "Bauabschnitt 1" }];
    entwurf.abfragevariantenBauleitplanverfahren = [abfragevariante];
    expect(findFaultInAbfrageForEntwurf(entwurf)).toBe("Die Baugebiete sind anzugeben.");
  });

  it("should findFaultInBauleitplanverfahrenForSave enforce Start42Verfahren entweder-oder Regel", () => {
    const abfrage = {
      sobonRelevant: UncertainBoolean.False,
      mitzeichnungBeschlussentwurf: UncertainBoolean.False,
      sobonJahr: undefined,
      start42Verfahren: undefined,
      start42VerfahrenDatumUnbekannt: false,
    } as BauleitplanverfahrenModel;

    // Weder Datum noch Tickbox gesetzt -> Fehler
    expect(findFaultInBauleitplanverfahrenForSave(abfrage)).toBe(ENTWEDER_ODER_FEHLERMELDUNG);

    // Nur Tickbox gesetzt -> kein Fehler bzgl. der entweder-oder Regel
    abfrage.start42VerfahrenDatumUnbekannt = true;
    expect(findFaultInBauleitplanverfahrenForSave(abfrage)).not.toBe(ENTWEDER_ODER_FEHLERMELDUNG);

    // Nur Datum gesetzt -> kein Fehler bzgl. der entweder-oder Regel
    abfrage.start42VerfahrenDatumUnbekannt = false;
    abfrage.start42Verfahren = new Date(2026, 2, 1);
    expect(findFaultInBauleitplanverfahrenForSave(abfrage)).not.toBe(ENTWEDER_ODER_FEHLERMELDUNG);

    // Beides gesetzt -> Fehler
    abfrage.start42VerfahrenDatumUnbekannt = true;
    expect(findFaultInBauleitplanverfahrenForSave(abfrage)).toBe(ENTWEDER_ODER_FEHLERMELDUNG);
  });

  it("should findFaultInBaurate", () => {
    const baurate = new BaurateModel({
      jahr: 2002,
      weGeplant: 50,
      gfWohnenGeplant: 50,
      foerdermix: {
        foerderarten: [
          { bezeichnung: "Baugemeinschaften", anteilProzent: 10 },
          { bezeichnung: "EinUndZweifamilienhaeuser", anteilProzent: 10 },
          { bezeichnung: "FreifinanzierterGeschosswohnungsbau", anteilProzent: 10 },
          { bezeichnung: "GefoerderterMietwohnungsbau", anteilProzent: 10 },
          { bezeichnung: "KonzeptionellerMietwohnungsbau", anteilProzent: 10 },
          { bezeichnung: "MuenchenModell", anteilProzent: 10 },
          { bezeichnung: "PreisgedaempfterMietwohnungsbau", anteilProzent: 50 },
        ],
      },
    });

    const foerdermixErrorAbove = findFaultInBaurate(baurate);

    expect(foerdermixErrorAbove).toBe("Fördermix Gesamtanteil in Baurate 2002 ist über 100 %");

    const anteilPreisgedaempfterMietwohnungsbau = baurate.foerdermix.foerderarten?.find(
      (item) => item.bezeichnung === "PreisgedaempfterMietwohnungsbau",
    );

    if (anteilPreisgedaempfterMietwohnungsbau !== undefined) {
      anteilPreisgedaempfterMietwohnungsbau.anteilProzent = 30;
    }

    const foerdermixErrorBelow = findFaultInBaurate(baurate);

    expect(foerdermixErrorBelow).toBe("Fördermix Gesamtanteil in Baurate 2002 ist unter 100 %");
  });

  it("findFaultInHausFuerKinderForSave prüft beide Platzverteilungen", () => {
    const hausFuerKinder = {
      ...createHausFuerKinderDto(),
      nameEinrichtung: "HfK",
      status: InfrastruktureinrichtungDtoStatusEnum.Bestand,
      adresse: { angabeLageErgaenzendeAdressinformation: "Am Platz" },
      verteilungKitaplanungsbereiche: [{ planungsbereich: "21_45", anteil: 100 }],
      verteilungGrundschulsprengel: [
        { planungsbereich: "101", anteil: 50 },
        { planungsbereich: "102", anteil: 50 },
      ],
    };
    expect(findFaultInHausFuerKinderForSave(hausFuerKinder)).toBeNull();

    hausFuerKinder.verteilungGrundschulsprengel = [{ planungsbereich: "101", anteil: 70 }];
    expect(findFaultInHausFuerKinderForSave(hausFuerKinder)).toBe(
      "Verteilung der Hortplätze: Die Anteile ergeben 70 % statt 100 %",
    );

    hausFuerKinder.verteilungKitaplanungsbereiche = [{ planungsbereich: "21_45", anteil: 90 }];
    expect(findFaultInHausFuerKinderForSave(hausFuerKinder)).toBe(
      "Verteilung der Kita-Plätze: Die Anteile ergeben 90 % statt 100 %",
    );
  });

  it("Validate Tagesheim", () => {
    const tagesheim = createTagesheimDto();

    expect(findFaultInTagesheimForSave(tagesheim)).toBe(
      "Bitte das Jahr der Fertigstellung der Infrastruktureinrichtung angeben",
    );
    tagesheim.status = "BESTAND";

    expect(findFaultInTagesheimForSave(tagesheim)).toBe(
      "\'Angabe zur Lage und ergänzende Adressinformationen\' oder Adresse muss angegeben werden",
    );

    tagesheim.adresse!.angabeLageErgaenzendeAdressinformation = "Niemandsland";
    expect([null, ""]).toContain(findFaultInTagesheimForSave(tagesheim));

    tagesheim.anlassPlanung = InfrastruktureinrichtungDtoAnlassPlanungEnum.NeubauBebauungsplan;
    expect(findFaultInTagesheimForSave(tagesheim)).toBe("Der Anlass der Planung ist ungültig.");
    tagesheim.anlassPlanung = InfrastruktureinrichtungDtoAnlassPlanungEnum.Bauprogramm;

    tagesheim.einrichtungstraeger = TagesheimDtoEinrichtungstraegerEnum.ElternKindInitiative;
    expect(findFaultInTagesheimForSave(tagesheim)).toBe(
      "Die Art des Einrichtungsträgers muss eine städtische Einrichtung sein",
    );
  });
});
