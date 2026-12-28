import {
  // Adresse
  AdresseDto,
  // AbfrageDto's
  AbfrageDto,
  BauleitplanverfahrenDto,
  BaugenehmigungsverfahrenDto,
  WeiteresVerfahrenDto,
  // AbfragevariantenDto's
  AbfragevarianteBauleitplanverfahrenDto,
  AbfragevarianteBaugenehmigungsverfahrenDto,
  AbfragevarianteWeiteresVerfahrenDto,
  // Bedarfsmeldung
  BedarfsmeldungDto,
  // Baurate / Fördermix
  BaurateDto,
  FoerderartDto,
  FoerdermixDto,
  FoerdermixStammDto,
  // Bauabschnitt
  BauabschnittDto,
  // Baugebiet
  BaugebietDto,
  // Bauvorhaben
  BauvorhabenDto,
  // Infrastruktureinrichtungen
  InfrastruktureinrichtungDto,
  KinderkrippeDto,
  KindergartenDto,
  HausFuerKinderDto,
  HortDto,
  TagesheimDto,
  GsNachmittagBetreuungDto,
  SchuleDto,
  GrundschuleDto,
  MittelschuleDto,
  NachbarschaftstreffDto,
  // Dokumente
  DokumentDto,
  FilepathDto,
  PresignedUrlDto,
  // Kommentar
  KommentarBauvorhabenDto,
  KommentarInfrastruktureinrichtungDto,
  // Suche
  SearchQueryAndSortingDto,
  SobonBerechnungDto,
  InfrastruktureinrichtungDtoAnlassPlanungEnum,
  KinderkrippeDtoEinrichtungstraegerEnum,
  HortDtoEinrichtungstraegerEnum,
  TagesheimDtoEinrichtungstraegerEnum,
} from "@/api/api-client/isi-backend";
import {
  // dreiwertiges Boolean
  UncertainBoolean,
  // Status der Abfrage
  StatusAbfrage,
  // AbfrageArtEnum
  AbfrageDtoArtAbfrageEnum,
  // Abfrage VerfahrensstandEnum's
  BauleitplanverfahrenDtoVerfahrensstandEnum,
  BaugenehmigungsverfahrenDtoVerfahrensstandEnum,
  WeiteresVerfahrenDtoVerfahrensstandEnum,
  // Abfragevariante ArtAbfragevarianteEnum's
  AbfragevarianteBauleitplanverfahrenDtoArtAbfragevarianteEnum,
  AbfragevarianteBaugenehmigungsverfahrenDtoArtAbfragevarianteEnum,
  AbfragevarianteWeiteresVerfahrenDtoArtAbfragevarianteEnum,
  // Abfragevariante WesentlicheRechtsgrundlageEnum's
  AbfragevarianteBauleitplanverfahrenDtoPlanartEnum,
  AbfragevarianteBaugenehmigungsverfahrenDtoWesentlicheRechtsgrundlageEnum,
  AbfragevarianteWeiteresVerfahrenDtoWesentlicheRechtsgrundlageEnum,
  // Abfragevariante SobonOrientierungswertJahrEnum's
  AbfragevarianteBaugenehmigungsverfahrenDtoSobonOrientierungswertJahrPlanungsursaechlichEnum,
  AbfragevarianteBauleitplanverfahrenDtoSobonOrientierungswertJahrPlanungsursaechlichEnum,
  AbfragevarianteWeiteresVerfahrenDtoSobonOrientierungswertJahrPlanungsursaechlichEnum,
  // Bedarfsmeldung
  BedarfsmeldungDtoInfrastruktureinrichtungTypEnum,
  // Baugebiet
  BaugebietDtoArtBaulicheNutzungEnum,
  // Bauvorhaben
  BauvorhabenDtoArtFnpEnum,
  BauvorhabenDtoWesentlicheRechtsgrundlageEnum,
  BauvorhabenDtoVerfahrensstandEnum,
  // Infrastruktureinrichtungen
  InfrastruktureinrichtungDtoStatusEnum,
  InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum,
  SchuleDtoEinrichtungstraegerEnum,
  KindergartenDtoEinrichtungstraegerEnum,
  HausFuerKinderDtoEinrichtungstraegerEnum,
  GsNachmittagBetreuungDtoEinrichtungstraegerEnum,
  NachbarschaftstreffDtoKooperationEnum,
  // Dokumente
  DokumentDtoArtDokumentEnum,
  // Suche
  SearchQueryAndSortingDtoSortByEnum,
  SearchQueryAndSortingDtoSortOrderEnum,
} from "@/api/api-client/isi-backend";
import { v4 as uuidv4 } from "uuid";
import type { AdressSucheDto, MuenchenAdresseDto } from "@/api/api-client/isi-master-eai";
import SearchQueryAndSortingModel from "@/types/model/search/SearchQueryAndSortingModel";

export function createSearchQueryAndSortingModel(): SearchQueryAndSortingModel {
  const searchQueryAndSortingDto = {
    searchQuery: "",
    selectBauleitplanverfahren: true,
    selectBaugenehmigungsverfahren: true,
    selectWeiteresVerfahren: true,
    selectBauvorhaben: true,
    selectGrundschule: true,
    selectGsNachmittagBetreuung: true,
    selectHausFuerKinder: true,
    selectHort: true,
    selectTagesheim: true,
    selectKindergarten: true,
    selectKinderkrippe: true,
    selectMittelschule: true,
    selectNachbarschaftstreff: true,
    filterStadtbezirkNummer: undefined,
    filterKitaplanungsbereichKitaPlbT: undefined,
    filterGrundschulsprengelNummer: undefined,
    filterMittelschulsprengelNummer: undefined,
    filterRealisierungsbeginnVon: undefined,
    filterRealisierungsbeginnBis: undefined,
    filterNurEigeneAbfragen: false,
    filterStatusAbfrage: undefined,
    filterSobonRelevant: UncertainBoolean.Unspecified,
    filterWeGesamtVon: undefined,
    filterWeGesamtBis: undefined,
    filterGfWohnenGeplantVon: undefined,
    filterGfWohnenGeplantBis: undefined,
    filterVerfahrensstand: undefined,
    filterInfrastruktureinrichtungStatus: undefined,
    page: undefined,
    pageSize: undefined,
    sortBy: SearchQueryAndSortingDtoSortByEnum.LastModifiedDateTime,
    sortOrder: SearchQueryAndSortingDtoSortOrderEnum.Desc,
  } as SearchQueryAndSortingDto;
  return new SearchQueryAndSortingModel(searchQueryAndSortingDto);
}

/**
 * AbfrageDto
 */
export function createAbfrageDto(): AbfrageDto {
  return {
    id: "",
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    artAbfrage: AbfrageDtoArtAbfrageEnum.Unspecified,
    name: "",
    statusAbfrage: StatusAbfrage.Angelegt,
    anmerkung: undefined,
    bauvorhaben: undefined,
    sub: undefined,
    displayName: undefined,
    linkEakte: undefined,
    bearbeitungshistorie: undefined,
  };
}

/**
 * BauleitplanverfahrenDto
 */

export function createBauleitplanverfahrenDto(): BauleitplanverfahrenDto {
  return {
    // Basisklasse AbfrageDto
    id: "",
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    artAbfrage: AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren,
    name: "",
    statusAbfrage: StatusAbfrage.Angelegt,
    anmerkung: undefined,
    bauvorhaben: undefined,
    sub: undefined,
    displayName: undefined,
    linkEakte: undefined,
    bearbeitungshistorie: undefined,
    // Subklasse: BauleitplanverfahrenDto
    bebauungsplannummer: undefined,
    sobonRelevant: UncertainBoolean.Unspecified,
    sobonJahr: undefined,
    verfahrensstand: BauleitplanverfahrenDtoVerfahrensstandEnum.Unspecified,
    verfahrensstandFreieEingabe: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    dokumente: new Array<DokumentDto>(),
    fristBearbeitung: new Date(0),
    mitzeichnungBeschlussentwurf: UncertainBoolean.Unspecified,
    start42Verfahren: undefined,
    start42VerfahrenDatumUnbekannt: false,
    bauratenmethodikVorbelegung: undefined,
    abfragevariantenBauleitplanverfahren: new Array<AbfragevarianteBauleitplanverfahrenDto>(),
    abfragevariantenSachbearbeitungBauleitplanverfahren: new Array<AbfragevarianteBauleitplanverfahrenDto>(),
  };
}

/**
 * BaugenehmigungsverfahrenDto
 */
export function createBaugenehmigungsverfahrenDto(): BaugenehmigungsverfahrenDto {
  return {
    // Basisklasse AbfrageDto
    id: "",
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    artAbfrage: AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren,
    name: "",
    statusAbfrage: StatusAbfrage.Angelegt,
    anmerkung: undefined,
    bauvorhaben: undefined,
    sub: undefined,
    displayName: undefined,
    linkEakte: undefined,
    bearbeitungshistorie: undefined,
    // Subklasse: BaugenehmigungsverfahrenDto
    aktenzeichenProLbk: undefined,
    bebauungsplannummer: undefined,
    verfahrensstand: BaugenehmigungsverfahrenDtoVerfahrensstandEnum.Unspecified,
    verfahrensstandFreieEingabe: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    dokumente: new Array<DokumentDto>(),
    fristBearbeitung: new Date(0),
    abfragevariantenBaugenehmigungsverfahren: new Array<AbfragevarianteBaugenehmigungsverfahrenDto>(),
    abfragevariantenSachbearbeitungBaugenehmigungsverfahren: new Array<AbfragevarianteBaugenehmigungsverfahrenDto>(),
  };
}

/**
 * WeiteresVerfahrenDto
 */
export function createWeiteresVerfahrenDto(): WeiteresVerfahrenDto {
  return {
    // Basisklasse AbfrageDto
    id: "",
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    artAbfrage: AbfrageDtoArtAbfrageEnum.WeiteresVerfahren,
    name: "",
    statusAbfrage: StatusAbfrage.Angelegt,
    anmerkung: undefined,
    bauvorhaben: undefined,
    sub: undefined,
    displayName: undefined,
    linkEakte: undefined,
    bearbeitungshistorie: undefined,
    // Subklasse: WeiteresVerfahrenDto
    aktenzeichenProLbk: undefined,
    bebauungsplannummer: undefined,
    sobonRelevant: UncertainBoolean.Unspecified,
    sobonJahr: undefined,
    verfahrensstand: WeiteresVerfahrenDtoVerfahrensstandEnum.Unspecified,
    verfahrensstandFreieEingabe: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    dokumente: new Array<DokumentDto>(),
    fristBearbeitung: new Date(0),
    mitzeichnungBeschlussentwurf: UncertainBoolean.Unspecified,
    abfragevariantenWeiteresVerfahren: new Array<AbfragevarianteWeiteresVerfahrenDto>(),
    abfragevariantenSachbearbeitungWeiteresVerfahren: new Array<AbfragevarianteWeiteresVerfahrenDto>(),
  };
}

/**
 * AdresseDto
 */
export function createAdresseDto(): AdresseDto {
  return {
    angabeLageErgaenzendeAdressinformation: undefined,
    plz: undefined,
    ort: undefined,
    strasse: undefined,
    hausnummer: undefined,
    coordinate: undefined,
  };
}

/**
 * AbfragevarianteBauleitplanverfahrenDto
 */
export function createAbfragevarianteBauleitplanverfahrenDto(): AbfragevarianteBauleitplanverfahrenDto {
  return {
    id: "",
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    abfragevariantenNr: Number.NaN,
    artAbfragevariante: AbfragevarianteBauleitplanverfahrenDtoArtAbfragevarianteEnum.Bauleitplanverfahren,
    name: "",
    satzungsbeschluss: undefined,
    planart: Array<AbfragevarianteBauleitplanverfahrenDtoPlanartEnum>(),
    planartFreieEingabe: undefined,
    realisierungVon: Number.NaN,
    gfWohnenGesamt: undefined,
    gfWohnenSobonUrsaechlich: undefined,
    gfWohnenBestandswohnbaurecht: undefined,
    gfWohnenSonderwohnformen: false,
    gfWohnenStudentischesWohnen: undefined,
    gfWohnenSeniorinnenWohnen: undefined,
    gfWohnenWeiteresNichtInfrastrukturrelevantesWohnen: undefined,
    gfAnmerkung: undefined,
    weGesamt: undefined,
    weSonderwohnformen: false,
    weStudentischesWohnen: undefined,
    weSeniorinnenWohnen: undefined,
    weWeiteresNichtInfrastrukturrelevantesWohnen: undefined,
    weAnmerkung: undefined,
    sobonOrientierungswertJahrPlanungsursaechlich:
      AbfragevarianteBauleitplanverfahrenDtoSobonOrientierungswertJahrPlanungsursaechlichEnum.Unspecified,
    sobonBerechnung: createSobonBerechnungBauleitplanverfahren(),
    stammdatenGueltigAb: new Date(0),
    hasBauratendateiInput: false,
    anmerkungBauratendateiInput: undefined,
    bauratendateiInputBasis: undefined,
    bauratendateiInput: [],
    anmerkung: undefined,
    dokumente: [],
    bedarfsmeldungFachreferate: new Array<BedarfsmeldungDto>(),
    bedarfsmeldungAbfrageersteller: new Array<BedarfsmeldungDto>(),
    bedarfsmeldungDokumenteAbfrageersteller: [],
    bedarfsmeldungDokumenteFachreferate: [],
    anmerkungFachreferate: undefined,
    anmerkungAbfrageersteller: undefined,
    bauabschnitte: [],
  };
}

/**
 * AbfragevarianteBaugenehmigungsverfahrenDto
 */
export function createAbfragevarianteBaugenehmigungsverfahrenDto(): AbfragevarianteBaugenehmigungsverfahrenDto {
  return {
    id: "",
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    abfragevariantenNr: Number.NaN,
    artAbfragevariante: AbfragevarianteBaugenehmigungsverfahrenDtoArtAbfragevarianteEnum.Baugenehmigungsverfahren,
    name: "",
    wesentlicheRechtsgrundlage: Array<AbfragevarianteBaugenehmigungsverfahrenDtoWesentlicheRechtsgrundlageEnum>(),
    wesentlicheRechtsgrundlageFreieEingabe: undefined,
    wesentlicheRechtsgrundlageAngabenZurBefreiung: undefined,
    realisierungVon: Number.NaN,
    gfWohnenGesamt: undefined,
    gfWohnenBaurechtlichGenehmigt: undefined,
    gfWohnenBaurechtlichFestgesetzt: undefined,
    gfWohnenBestandswohnbaurecht: undefined,
    gfWohnenSonderwohnformen: false,
    gfWohnenStudentischesWohnen: undefined,
    gfWohnenSeniorinnenWohnen: undefined,
    gfWohnenWeiteresNichtInfrastrukturrelevantesWohnen: undefined,
    gfAnmerkung: undefined,
    weGesamt: undefined,
    weBaurechtlichGenehmigt: undefined,
    weBaurechtlichFestgesetzt: undefined,
    weSonderwohnformen: false,
    weStudentischesWohnen: undefined,
    weSeniorinnenWohnen: undefined,
    weWeiteresNichtInfrastrukturrelevantesWohnen: undefined,
    weAnmerkung: undefined,
    sobonOrientierungswertJahrPlanungsursaechlich:
      AbfragevarianteBaugenehmigungsverfahrenDtoSobonOrientierungswertJahrPlanungsursaechlichEnum.Unspecified,
    stammdatenGueltigAb: new Date(0),
    hasBauratendateiInput: false,
    anmerkungBauratendateiInput: undefined,
    bauratendateiInputBasis: undefined,
    bauratendateiInput: [],
    anmerkung: undefined,
    dokumente: [],
    bedarfsmeldungFachreferate: new Array<BedarfsmeldungDto>(),
    bedarfsmeldungAbfrageersteller: new Array<BedarfsmeldungDto>(),
    bedarfsmeldungDokumenteAbfrageersteller: [],
    bedarfsmeldungDokumenteFachreferate: [],
    anmerkungFachreferate: undefined,
    anmerkungAbfrageersteller: undefined,
    bauabschnitte: [],
  };
}

/**
 * AbfragevarianteWeiteresVerfahrenDto
 */
export function createAbfragevarianteWeiteresVerfahrenDto(): AbfragevarianteWeiteresVerfahrenDto {
  return {
    id: "",
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    abfragevariantenNr: Number.NaN,
    artAbfragevariante: AbfragevarianteWeiteresVerfahrenDtoArtAbfragevarianteEnum.WeiteresVerfahren,
    name: "",
    satzungsbeschluss: undefined,
    wesentlicheRechtsgrundlage: Array<AbfragevarianteWeiteresVerfahrenDtoWesentlicheRechtsgrundlageEnum>(),
    wesentlicheRechtsgrundlageFreieEingabe: undefined,
    wesentlicheRechtsgrundlageAngabenZurBefreiung: undefined,
    realisierungVon: Number.NaN,
    gfWohnenGesamt: undefined,
    gfWohnenBaurechtlichGenehmigt: undefined,
    gfWohnenBaurechtlichFestgesetzt: undefined,
    gfWohnenSobonUrsaechlich: undefined,
    gfWohnenBestandswohnbaurecht: undefined,
    gfWohnenSonderwohnformen: false,
    gfWohnenStudentischesWohnen: undefined,
    gfWohnenSeniorinnenWohnen: undefined,
    gfWohnenWeiteresNichtInfrastrukturrelevantesWohnen: undefined,
    gfAnmerkung: undefined,
    weGesamt: undefined,
    weBaurechtlichGenehmigt: undefined,
    weBaurechtlichFestgesetzt: undefined,
    weSonderwohnformen: false,
    weStudentischesWohnen: undefined,
    weSeniorinnenWohnen: undefined,
    weWeiteresNichtInfrastrukturrelevantesWohnen: undefined,
    weAnmerkung: undefined,
    sobonOrientierungswertJahrPlanungsursaechlich:
      AbfragevarianteWeiteresVerfahrenDtoSobonOrientierungswertJahrPlanungsursaechlichEnum.Unspecified,
    sobonBerechnung: createSobonBerechnungWeiteresVerfahren(),
    stammdatenGueltigAb: new Date(0),
    hasBauratendateiInput: false,
    anmerkungBauratendateiInput: undefined,
    bauratendateiInputBasis: undefined,
    bauratendateiInput: [],
    anmerkung: undefined,
    dokumente: [],
    bedarfsmeldungFachreferate: new Array<BedarfsmeldungDto>(),
    bedarfsmeldungAbfrageersteller: new Array<BedarfsmeldungDto>(),
    bedarfsmeldungDokumenteAbfrageersteller: [],
    bedarfsmeldungDokumenteFachreferate: [],
    anmerkungFachreferate: undefined,
    anmerkungAbfrageersteller: undefined,
    bauabschnitte: [],
  };
}

export function createSobonBerechnungBauleitplanverfahren(): SobonBerechnungDto {
  return {
    sobonFoerdermix: createFoerdermixDto(),
    isASobonBerechnung: false,
    sobonOrientierungswertJahrSobonUrsaechlich:
      AbfragevarianteBauleitplanverfahrenDtoSobonOrientierungswertJahrPlanungsursaechlichEnum.Unspecified,
    versorgungsquoteHortSobon: undefined,
    bauratenmethodik: undefined,
  };
}

export function createSobonBerechnungWeiteresVerfahren(): SobonBerechnungDto {
  return {
    sobonFoerdermix: createFoerdermixDto(),
    isASobonBerechnung: false,
    sobonOrientierungswertJahrSobonUrsaechlich:
      AbfragevarianteWeiteresVerfahrenDtoSobonOrientierungswertJahrPlanungsursaechlichEnum.Unspecified,
    versorgungsquoteHortSobon: undefined,
    bauratenmethodik: undefined,
  };
}

/**
 * BedarfsmeldungDto
 */
export function createBedarfsmeldungDto(): BedarfsmeldungDto {
  return {
    anzahlEinrichtungen: undefined,
    infrastruktureinrichtungTyp: BedarfsmeldungDtoInfrastruktureinrichtungTypEnum.Unspecified,
    anzahlKinderkrippengruppen: undefined,
    anzahlKindergartengruppen: undefined,
    anzahlHortgruppen: undefined,
    anzahlGrundschulzuege: undefined,
  };
}

/**
 * BauvorhabenDto
 */
export function createBauvorhabenDto(): BauvorhabenDto {
  return {
    id: "",
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bearbeitendePerson: undefined,
    nameVorhaben: "",
    grundstuecksgroesse: Number.NaN,
    verfahrensstand: BauvorhabenDtoVerfahrensstandEnum.Unspecified,
    bauvorhabenNummer: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    bebauungsplannummer: undefined,
    fisNummer: undefined,
    anmerkung: undefined,
    sobonRelevant: UncertainBoolean.Unspecified,
    sobonJahr: undefined,
    wesentlicheRechtsgrundlage: new Array<BauvorhabenDtoWesentlicheRechtsgrundlageEnum>(),
    wesentlicheRechtsgrundlageFreieEingabe: undefined,
    wesentlicheRechtsgrundlageAngabenZurBefreiung: undefined,
    artFnp: new Array<BauvorhabenDtoArtFnpEnum>(),
    dokumente: [],
    relevanteAbfragevariante: undefined,
  };
}

/**
 * FilepathDto
 */
export function createFilepathDto(): FilepathDto {
  return {
    pathToFile: "",
  };
}

export function createFilepathFor(nameRootFolder: string): string {
  return `${nameRootFolder}/${uuidv4()}/`;
}

/**
 * PresignedUrlDto
 */
export function createPresignedUrlDto(): PresignedUrlDto {
  return {
    httpMethodToUse: undefined,
    url: undefined,
  };
}

/**
 * DokumentDto
 */
export function createDokumentDto(): DokumentDto {
  return {
    id: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    filePath: createFilepathDto(),
    artDokument: DokumentDtoArtDokumentEnum.Unspecified,
  };
}

/**
 * BauabschnittDto
 */
export function createBauabschnittDto(): BauabschnittDto {
  return {
    id: undefined,
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bezeichnung: "",
    baugebiete: [],
    technical: false,
  };
}

/**
 * BauabschnittDto-Platzhalter
 */
export function createTechnicalBauabschnittDto(): BauabschnittDto {
  return {
    id: undefined,
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bezeichnung: "Platzhalter",
    baugebiete: [],
    technical: true,
  };
}

/**
 * BaugebietDto
 */
export function createBaugebietDto(): BaugebietDto {
  return {
    id: undefined,
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bezeichnung: "",
    realisierungVon: Number.NaN,
    artBaulicheNutzung: BaugebietDtoArtBaulicheNutzungEnum.Unspecified,
    bauraten: [],
    technical: false,
  };
}

/**
 * BaugebietDto-Platzhalter
 */
export function createTechnicalBaugebietDto(): BaugebietDto {
  return {
    id: undefined,
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bezeichnung: "Platzhalter",
    realisierungVon: Number.NaN,
    artBaulicheNutzung: BaugebietDtoArtBaulicheNutzungEnum.Ge,
    bauraten: [],
    technical: true,
  };
}

/**
 * BaurateDto
 */
export function createBaurateDto(): BaurateDto {
  return {
    id: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    gfWohnenGeplant: undefined,
    weGeplant: undefined,
    jahr: Number.NaN,
    foerdermix: {
      bezeichnung: "",
      bezeichnungJahr: "",
      foerderarten: new Array<FoerderartDto>(),
    },
  };
}

export function createFoerdermixDto(): FoerdermixDto {
  return {
    bezeichnung: "",
    bezeichnungJahr: "",
    foerderarten: new Array<FoerderartDto>(),
  };
}

export function createFoerdermixStammDto(): FoerdermixStammDto {
  return {
    foerdermix: {
      bezeichnung: "",
      bezeichnungJahr: "",
      foerderarten: new Array<FoerderartDto>(),
    },
  };
}

/**
 * InfrastruktureinrichtungDto
 */
export function createInfrastruktureinrichtungDto(): InfrastruktureinrichtungDto {
  return {
    id: "",
    version: undefined,
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bearbeitendePerson: undefined,
    infrastruktureinrichtungTyp: InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Unspecified,
    lfdNr: undefined,
    bauvorhaben: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    nameEinrichtung: "",
    fertigstellungsjahr: Number.NaN,
    status: InfrastruktureinrichtungDtoStatusEnum.Unspecified,
    flaecheGesamtgrundstueck: undefined,
    flaecheTeilgrundstueck: undefined,
    anlassPlanung: InfrastruktureinrichtungDtoAnlassPlanungEnum.Unspecified,
  };
}

/**
 * SchuleDto
 */
export function createSchuleDto(): SchuleDto {
  return {
    anzahlKlassen: Number.NaN,
    anzahlPlaetze: Number.NaN,
    einrichtungstraeger: SchuleDtoEinrichtungstraegerEnum.Unspecified,
  };
}

/**
 * KinderkrippeDto
 */
export function createKinderkrippeDto(): KinderkrippeDto {
  return {
    id: "",
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bearbeitendePerson: undefined,
    infrastruktureinrichtungTyp: InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Kinderkrippe,
    lfdNr: undefined,
    bauvorhaben: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    nameEinrichtung: "",
    fertigstellungsjahr: undefined,
    fertigstellungsmonat: undefined,
    status: InfrastruktureinrichtungDtoStatusEnum.Unspecified,
    anlassPlanung: InfrastruktureinrichtungDtoAnlassPlanungEnum.Unspecified,
    einrichtungstraeger: KinderkrippeDtoEinrichtungstraegerEnum.Unspecified,
    sobonRelevant: UncertainBoolean.Unspecified,
    muenchnerKitafoerderung: false,
    miniKita: false,
    integrationseinrichtung: false,
    nameTraeger: "",
    gesamtplaetzeNachBE: Number.NaN,
    kinderkrippenplaetzeNachBE: Number.NaN,
    sollBelegungKinderkrippenplaetzeKePlus: Number.NaN,
    sollBelegungKinderkrippenplaetze: Number.NaN,
    belegungKinderkrippenplaetze: Number.NaN,
    ueberregionaleKinderkrippenplaetze: Number.NaN,
    integrationsplaetzeKinderkrippeKePlus: Number.NaN,
    integrationsplaetzeKinderkrippe: Number.NaN,
    belegungIntegrationsplaetzeKinderkrippe: Number.NaN,
    linkKePlus: "",
    verteilungKitaplanungsbereiche: [],
  };
}

/**
 * KindergartenDto
 */
export function createKindergartenDto(): KindergartenDto {
  return {
    id: "",
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bearbeitendePerson: undefined,
    infrastruktureinrichtungTyp: InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Kindergarten,
    lfdNr: undefined,
    bauvorhaben: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    nameEinrichtung: "",
    fertigstellungsjahr: undefined,
    status: InfrastruktureinrichtungDtoStatusEnum.Unspecified,
    anlassPlanung: InfrastruktureinrichtungDtoAnlassPlanungEnum.Unspecified,
    einrichtungstraeger: KindergartenDtoEinrichtungstraegerEnum.Unspecified,
    sobonRelevant: UncertainBoolean.Unspecified,
    muenchnerKitafoerderung: false,
    miniKita: false,
    integrationseinrichtung: false,
    nameTraeger: "",
    gesamtplaetzeNachBE: Number.NaN,
    kindergartenplaetzeNachBE: Number.NaN,
    sollBelegungKindergartenplaetzeKePlus: Number.NaN,
    sollBelegungKindergartenplaetze: Number.NaN,
    belegungKindergartenplaetze: Number.NaN,
    ueberregionaleKindergartenplaetze: Number.NaN,
    integrationsplaetzeKindergartenKePlus: Number.NaN,
    integrationsplaetzeKindergarten: Number.NaN,
    belegungIntegrationsplaetzeKindergarten: Number.NaN,
    linkKePlus: "",
    verteilungKitaplanungsbereiche: [],
  };
}

/**
 * HausFuerKinderDto
 */
export function createHausFuerKinderDto(): HausFuerKinderDto {
  return {
    id: "",
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bearbeitendePerson: undefined,
    infrastruktureinrichtungTyp: InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.HausFuerKinder,
    lfdNr: undefined,
    bauvorhaben: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    nameEinrichtung: "",
    fertigstellungsjahr: undefined,
    status: InfrastruktureinrichtungDtoStatusEnum.Unspecified,
    anlassPlanung: InfrastruktureinrichtungDtoAnlassPlanungEnum.Unspecified,
    einrichtungstraeger: HausFuerKinderDtoEinrichtungstraegerEnum.Unspecified,
    sobonRelevant: UncertainBoolean.Unspecified,
    muenchnerKitafoerderung: false,
    miniKita: false,
    kitz: false,
    integrationseinrichtung: false,
    nameTraeger: "",
    linkKePlus: "",
    gesamtplaetzeNachBE: Number.NaN,
    kinderkrippenplaetzeNachBE: Number.NaN,
    sollBelegungKinderkrippenplaetzeKePlus: Number.NaN,
    sollBelegungKinderkrippenplaetze: Number.NaN,
    belegungKinderkrippenplaetze: Number.NaN,
    ueberregionaleKinderkrippenplaetze: Number.NaN,
    integrationsplaetzeKinderkrippeKePlus: Number.NaN,
    integrationsplaetzeKinderkrippe: Number.NaN,
    belegungIntegrationsplaetzeKinderkrippe: Number.NaN,
    kindergartenplaetzeNachBE: Number.NaN,
    sollBelegungKindergartenplaetzeKePlus: Number.NaN,
    sollBelegungKindergartenplaetze: Number.NaN,
    belegungKindergartenplaetze: Number.NaN,
    ueberregionaleKindergartenplaetze: Number.NaN,
    integrationsplaetzeKindergartenKePlus: Number.NaN,
    integrationsplaetzeKindergarten: Number.NaN,
    belegungIntegrationsplaetzeKindergarten: Number.NaN,
    hortplaetzeNachBE: Number.NaN,
    ueberregionaleHortplaetze: Number.NaN,
    belegungHortplaetze: Number.NaN,
    sollBelegungHortplaetzeKePlus: Number.NaN,
    sollBelegungHortplaetze: Number.NaN,
    integrationsplaetzeHortKePlus: Number.NaN,
    integrationsplaetzeHort: Number.NaN,
    belegungIntegrationsplaetzeHort: Number.NaN,
    verteilungKitaplanungsbereiche: [],
    verteilungGrundschulsprengel: [],
  };
}

/**
 * HortDto
 */
export function createHortDto(): HortDto {
  return {
    id: "",
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bearbeitendePerson: undefined,
    infrastruktureinrichtungTyp: InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Hort,
    lfdNr: undefined,
    bauvorhaben: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    nameEinrichtung: "",
    fertigstellungsjahr: undefined,
    fertigstellungsmonat: undefined,
    status: InfrastruktureinrichtungDtoStatusEnum.Unspecified,
    anlassPlanung: InfrastruktureinrichtungDtoAnlassPlanungEnum.Unspecified,
    einrichtungstraeger: HortDtoEinrichtungstraegerEnum.Unspecified,
    sobonRelevant: UncertainBoolean.Unspecified,
    muenchnerKitafoerderung: false,
    regionalhort: false,
    integrationseinrichtung: false,
    nameTraeger: "",
    gesamtplaetzeNachBE: Number.NaN,
    hortplaetzeNachBE: Number.NaN,
    belegungHortplaetze: Number.NaN,
    ueberregionaleHortplaetze: Number.NaN,
    sollBelegungHortplaetzeKePlus: Number.NaN,
    sollBelegungHortplaetze: Number.NaN,
    integrationsplaetzeHortKePlus: Number.NaN,
    integrationsplaetzeHort: Number.NaN,
    belegungIntegrationsplaetzeHort: Number.NaN,
    linkKePlus: "",
    verteilungGrundschulsprengel: [],
  };
}

/**
 * TagesheimDto
 */
export function createTagesheimDto(): TagesheimDto {
  return {
    id: "",
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bearbeitendePerson: undefined,
    infrastruktureinrichtungTyp: InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Tagesheim,
    lfdNr: undefined,
    bauvorhaben: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    nameEinrichtung: "",
    fertigstellungsjahr: undefined,
    fertigstellungsmonat: undefined,
    status: InfrastruktureinrichtungDtoStatusEnum.Unspecified,
    anlassPlanung: InfrastruktureinrichtungDtoAnlassPlanungEnum.Unspecified,
    einrichtungstraeger: KinderkrippeDtoEinrichtungstraegerEnum.StaedtischeEinrichtung,
    integrationseinrichtung: false,
    gesamtplaetzeNachBE: Number.NaN,
    tagesheimplaetzeNachBE: Number.NaN,
    sollBelegungTagesheimplaetzeKePlus: Number.NaN,
    sollBelegungTagesheimplaetze: Number.NaN,
    belegungTagesheimplaetze: Number.NaN,
    ueberregionaleTagesheimplaetze: Number.NaN,
    integrationsplaetzeTagesheimKePlus: Number.NaN,
    integrationsplaetzeTagesheim: Number.NaN,
    belegungIntegrationsplaetzeTagesheim: Number.NaN,
    linkKePlus: "",
  };
}

/**
 * GsNachmittagBetreuungDto (Nachmittagsbetreuung für Grundschulkinder)
 */
export function createGsNachmittagBetreuungDto(): GsNachmittagBetreuungDto {
  return {
    id: "",
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bearbeitendePerson: undefined,
    infrastruktureinrichtungTyp: InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.GsNachmittagBetreuung,
    lfdNr: undefined,
    bauvorhaben: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    nameEinrichtung: "",
    fertigstellungsjahr: Number.NaN,
    status: InfrastruktureinrichtungDtoStatusEnum.Unspecified,
    einrichtungstraeger: GsNachmittagBetreuungDtoEinrichtungstraegerEnum.Unspecified,
    flaecheGesamtgrundstueck: undefined,
    flaecheTeilgrundstueck: undefined,
    artGsNachmittagBetreuung: undefined,
    anzahlHortGruppen: Number.NaN,
    anzahlHortPlaetze: Number.NaN,
    anlassPlanung: InfrastruktureinrichtungDtoAnlassPlanungEnum.Unspecified,
    verteilungGrundschulsprengel: [],
  };
}

/**
 * GrundschuleDto
 */
export function createGrundschuleDto(): GrundschuleDto {
  return {
    id: "",
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bearbeitendePerson: undefined,
    infrastruktureinrichtungTyp: InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Grundschule,
    lfdNr: undefined,
    bauvorhaben: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    nameEinrichtung: "",
    fertigstellungsjahr: Number.NaN,
    status: InfrastruktureinrichtungDtoStatusEnum.Unspecified,
    flaecheGesamtgrundstueck: undefined,
    flaecheTeilgrundstueck: undefined,
    anlassPlanung: InfrastruktureinrichtungDtoAnlassPlanungEnum.Unspecified,
    schule: createSchuleDto(),
  };
}

/**
 * MittelschuleDto
 */
export function createMittelschuleDto(): MittelschuleDto {
  return {
    id: "",
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bearbeitendePerson: undefined,
    infrastruktureinrichtungTyp: InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Mittelschule,
    lfdNr: undefined,
    bauvorhaben: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    nameEinrichtung: "",
    fertigstellungsjahr: Number.NaN,
    status: InfrastruktureinrichtungDtoStatusEnum.Unspecified,
    flaecheGesamtgrundstueck: undefined,
    flaecheTeilgrundstueck: undefined,
    anlassPlanung: InfrastruktureinrichtungDtoAnlassPlanungEnum.Unspecified,
    schule: createSchuleDto(),
  };
}

/**
 * NachbarschaftstreffDto
 */
export function createNachbarschaftstreffDto(): NachbarschaftstreffDto {
  return {
    id: "",
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
    bearbeitendePerson: undefined,
    infrastruktureinrichtungTyp: InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Nachbarschaftstreff,
    lfdNr: undefined,
    bauvorhaben: undefined,
    adresse: createAdresseDto(),
    verortung: undefined,
    nameEinrichtung: "",
    fertigstellungsjahr: undefined,
    status: InfrastruktureinrichtungDtoStatusEnum.Unspecified,
    kooperation: NachbarschaftstreffDtoKooperationEnum.Unspecified,
    kooperationFreieEingabe: "",
    sobonRelevant: UncertainBoolean.Unspecified,
    anlassPlanung: InfrastruktureinrichtungDtoAnlassPlanungEnum.Unspecified,
  };
}

/**
 * AdressSucheDto
 */
export function createAdressSucheDto(): AdressSucheDto {
  return {
    query: "",
    page: undefined,
    pagesize: undefined,
  };
}

/**
 * MuenchenAdresseDto
 */
export function createMuenchenAdresseDto(): MuenchenAdresseDto {
  return {
    adresse: undefined,
    adressId: undefined,
    hausnummer: undefined,
    ortsname: undefined,
    strassenname: undefined,
    position: undefined,
    geozuordnungen: undefined,
  };
}

function todayAsString(): string {
  const today = new Date();
  const day = today.getDate().toString().padStart(2, "0");
  const month = (today.getMonth() + 1).toString().padStart(2, "0");
  return `${day}.${month}.${today.getFullYear()}`;
}

export function createKommentarBauvorhabenDto(): KommentarBauvorhabenDto {
  return {
    erstellungsdatum: new Date(),
    bearbeitendePerson: undefined,
    dokumente: [],
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
  };
}

export function createKommentarInfrastruktureinrichtungDto(): KommentarInfrastruktureinrichtungDto {
  return {
    erstellungsdatum: new Date(),
    bearbeitendePerson: undefined,
    dokumente: [],
    createdDateTime: undefined,
    lastModifiedDateTime: undefined,
  };
}

export const enum BedarfsmeldungTitle {
  FACHREFERATE = "Bedarfsmeldungen der Fachreferate",
  ABFRAGEERSTELLUNG = "Rückmeldung zu Bedarfsmeldungen durch Abfrageerstellung",
}
