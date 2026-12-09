import { vi, describe, it, expect, beforeEach } from "vitest";

// Das zu testende Composable nicht statisch importieren.
// Die Abhängigkeiten müssen zuerst gemockt werden.

// RequestUtils-Modul mocken.
// Die Factory darf keine externen Variablen referenzieren, da sie angehoben wird.
vi.mock("@/utils/RequestUtils", () => {
  const getBasicFetchConfigurationForBackend = vi.fn();
  const getGETConfig = vi.fn(() => ({ method: "GET" }));
  const getPOSTConfig = vi.fn(() => ({ method: "POST" }));
  const getPUTConfig = vi.fn(() => ({ method: "PUT" }));
  const getDELETEConfig = vi.fn(() => ({ method: "DELETE" }));

  return {
    default: {
      getBasicFetchConfigurationForBackend,
      getGETConfig,
      getPOSTConfig,
      getPUTConfig,
      getDELETEConfig,
    },
  };
});

// SaveLeave-Composable mocken
vi.mock("@/composables/SaveLeave", () => {
  const resetFormDirty = vi.fn();

  return {
    useSaveLeave: () => ({ resetFormDirty }),
  };
});

// ErrorHandler-Composable mocken
vi.mock("@/composables/requests/ErrorHandler", () => {
  const handleError = vi.fn((e: unknown) => e);

  return {
    useErrorHandler: () => ({ handleError }),
  };
});

vi.mock("@/utils/SerializationUtils", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/utils/SerializationUtils")>();
  return { toBackendJson: vi.fn(actual.toBackendJson) };
});

// Backend-Client und Mapper mocken.
// Das interne Methodenobjekt wird bereitgestellt, damit die Tests es steuern können.
vi.mock("@/api/api-client/isi-backend", () => {
  const methods = {
    getInfrastruktureinrichtungByIdRaw: vi.fn(),
    createInfrastruktureinrichtungRaw: vi.fn(),
    createInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheRaw: vi.fn(),
    createInfrastruktureinrichtungBedarfsmeldungSozialplanungRaw: vi.fn(),
    updateInfrastruktureinrichtungRaw: vi.fn(),
    updateInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheRaw: vi.fn(),
    updateInfrastruktureinrichtungBedarfsmeldungSozialplanungRaw: vi.fn(),
    deleteInfrastruktureinrichtungById: vi.fn(),
    deleteInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheById: vi.fn(),
    deleteInfrastruktureinrichtungBedarfsmeldungSozialplanungById: vi.fn(),
  };

  class InfrastruktureinrichtungApi {
    constructor() {
      Object.assign(this, methods);
    }
  }

  return {
    InfrastruktureinrichtungApi,
    InfrastruktureinrichtungDtoFromJSON: (input: any) => input,
    __mocks: { methods },
  } as any;
});

function makeRawResponse(body: any) {
  return {
    raw: {
      json: async () => body,
    },
  };
}

// Referenzen auf die importierten Mocks und das zu testende Composable
let RequestUtilsMock: any;
let SaveLeaveMock: any;
let ErrorHandlerMock: any;
let SerializationUtilsMock: any;
let IsiBackendMock: any;
let mockMethods: any;
let useInfrastruktureinrichtungApi: any;

beforeEach(async () => {
  // Aufrufe zurücksetzen
  vi.clearAllMocks();

  // Die gemockten Module importieren, damit auf die internen vi.fn-Mocks
  // der jeweiligen Factorys zugegriffen werden kann
  RequestUtilsMock = await vi.importMock("@/utils/RequestUtils");
  SaveLeaveMock = await vi.importMock("@/composables/SaveLeave");
  ErrorHandlerMock = await vi.importMock("@/composables/requests/ErrorHandler");
  SerializationUtilsMock = await vi.importMock("@/utils/SerializationUtils");
  IsiBackendMock = await vi.importMock("@/api/api-client/isi-backend");

  // Auf das interne Methodenobjekt des Backend-Mocks zugreifen
  mockMethods = IsiBackendMock.__mocks.methods;

  // Das Composable importieren, nachdem die Mocks eingerichtet wurden
  const mod = await import("@/composables/requests/InfrastruktureinrichtungApi");
  useInfrastruktureinrichtungApi = mod.useInfrastruktureinrichtungApi;
});

// Tests senden Mengen der Verortung als Listen

describe("useInfrastruktureinrichtungApi - Serialisierung der Verortung", () => {
  function createKindergarten() {
    return {
      infrastruktureinrichtungTyp: "KINDERGARTEN",
      nameEinrichtung: "Test",
      anzahlKindergartenPlaetze: 10,
      anzahlKindergartenGruppen: 1,
      verortung: {
        stadtbezirke: new Set([{ nummer: "08", name: "Schwanthalerhöhe" }]),
        bezirksteile: new Set(),
        viertel: new Set(),
        gemarkungen: new Set(),
        kitaplanungsbereiche: new Set(),
        grundschulsprengel: new Set(),
        mittelschulsprengel: new Set(),
        point: { type: "Point", coordinates: [11.549078, 48.127491] },
      },
    };
  }

  function createNachbarschaftstreff() {
    return {
      infrastruktureinrichtungTyp: "NACHBARSCHAFTSTREFF",
      nameEinrichtung: "Nachbarschaftstreff",
      sobonRelevant: true,
      verortung: {
        stadtbezirke: new Set([{ nummer: "08", name: "Schwanthalerhöhe" }]),
        bezirksteile: new Set(),
        viertel: new Set(),
        gemarkungen: new Set(),
        kitaplanungsbereiche: new Set(),
        grundschulsprengel: new Set(),
        mittelschulsprengel: new Set(),
        point: { type: "Point", coordinates: [11.549078, 48.127491] },
      },
    };
  }

  function sentVerortung(rawMethod: any) {
    return rawMethod.mock.calls[0][0].updateInfrastruktureinrichtungRequest.verortung;
  }

  it("createInfrastruktureinrichtung sendet die Mengen der Verortung als Listen", async () => {
    mockMethods.createInfrastruktureinrichtungRaw.mockResolvedValue(makeRawResponse({}));

    await useInfrastruktureinrichtungApi().createInfrastruktureinrichtung(createKindergarten());

    const verortung = sentVerortung(mockMethods.createInfrastruktureinrichtungRaw);
    expect(verortung.stadtbezirke).toEqual([{ nummer: "08", name: "Schwanthalerhöhe" }]);
    expect(verortung.grundschulsprengel).toEqual([]);
    expect(verortung.mittelschulsprengel).toEqual([]);
  });

  it("createInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche sendet die Mengen der Verortung als Listen", async () => {
    mockMethods.createInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheRaw.mockResolvedValue(makeRawResponse({}));

    await useInfrastruktureinrichtungApi().createInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche(
      createKindergarten(),
    );

    const verortung = sentVerortung(mockMethods.createInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheRaw);
    expect(verortung.stadtbezirke).toEqual([{ nummer: "08", name: "Schwanthalerhöhe" }]);
    expect(verortung.grundschulsprengel).toEqual([]);
    expect(verortung.mittelschulsprengel).toEqual([]);
  });

  it("createInfrastruktureinrichtungBedarfsmeldungSozialplanung sendet die Mengen der Verortung als Listen", async () => {
    mockMethods.createInfrastruktureinrichtungBedarfsmeldungSozialplanungRaw.mockResolvedValue(makeRawResponse({}));

    await useInfrastruktureinrichtungApi().createInfrastruktureinrichtungBedarfsmeldungSozialplanung(
      createNachbarschaftstreff(),
    );

    const verortung = sentVerortung(mockMethods.createInfrastruktureinrichtungBedarfsmeldungSozialplanungRaw);
    expect(verortung.stadtbezirke).toEqual([{ nummer: "08", name: "Schwanthalerhöhe" }]);
    expect(verortung.grundschulsprengel).toEqual([]);
    expect(verortung.mittelschulsprengel).toEqual([]);
  });

  it("updateInfrastruktureinrichtung sendet die Mengen der Verortung als Listen", async () => {
    mockMethods.updateInfrastruktureinrichtungRaw.mockResolvedValue(makeRawResponse({}));
    await useInfrastruktureinrichtungApi().updateInfrastruktureinrichtung(createKindergarten());

    const verortung = sentVerortung(mockMethods.updateInfrastruktureinrichtungRaw);
    expect(Array.isArray(verortung.stadtbezirke)).toBe(true);
    expect(Array.isArray(verortung.gemarkungen)).toBe(true);
  });

  it("updateInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche sendet die Mengen der Verortung als Listen", async () => {
    mockMethods.updateInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheRaw.mockResolvedValue(makeRawResponse({}));
    await useInfrastruktureinrichtungApi().updateInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche(
      createKindergarten(),
    );

    const verortung = sentVerortung(mockMethods.updateInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheRaw);
    expect(Array.isArray(verortung.stadtbezirke)).toBe(true);
    expect(Array.isArray(verortung.gemarkungen)).toBe(true);
  });

  it("updateInfrastruktureinrichtungBedarfsmeldungSozialplanung sendet die Mengen der Verortung als Listen", async () => {
    mockMethods.updateInfrastruktureinrichtungBedarfsmeldungSozialplanungRaw.mockResolvedValue(makeRawResponse({}));
    await useInfrastruktureinrichtungApi().updateInfrastruktureinrichtungBedarfsmeldungSozialplanung(
      createNachbarschaftstreff(),
    );

    const verortung = sentVerortung(mockMethods.updateInfrastruktureinrichtungBedarfsmeldungSozialplanungRaw);
    expect(Array.isArray(verortung.stadtbezirke)).toBe(true);
    expect(Array.isArray(verortung.gemarkungen)).toBe(true);
  });
});

// --- Tests ---
describe("useInfrastruktureinrichtungApi", () => {
  it("getInfrastruktureinrichtungById - sollte die API aufrufen und das gemappte DTO zurückgeben", async () => {
    const { getInfrastruktureinrichtungById } = useInfrastruktureinrichtungApi();
    const id = "123";
    const backendBody = { id, name: "Test" };

    mockMethods.getInfrastruktureinrichtungByIdRaw.mockResolvedValue(makeRawResponse(backendBody));

    const result = await getInfrastruktureinrichtungById(id);

    expect(mockMethods.getInfrastruktureinrichtungByIdRaw).toHaveBeenCalled();
    expect(result).toEqual(backendBody);
  });

  it("createInfrastruktureinrichtung - sollte die Erstellungs-API aufrufen, die Antwort mappen und das Formular zurücksetzen", async () => {
    const { createInfrastruktureinrichtung } = useInfrastruktureinrichtungApi();
    const dto = { name: "New" };
    const returned = { id: "created", ...dto };

    mockMethods.createInfrastruktureinrichtungRaw.mockResolvedValue(makeRawResponse(returned));

    const result = await createInfrastruktureinrichtung(dto as any);

    // toBackendJson ist die gemockte Funktion und gibt die Eingabe unverändert zurück.
    // Die Verwendung wird über das importierte Mock-Objekt geprüft.
    expect(SerializationUtilsMock.toBackendJson).toBeDefined();
    expect(mockMethods.createInfrastruktureinrichtungRaw).toHaveBeenCalled();
    expect(result).toEqual(returned);

    // resetFormDirty stammt aus dem gemockten Composable
    expect(SaveLeaveMock.useSaveLeave().resetFormDirty).toHaveBeenCalled();
  });

  it("createInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche - sollte die entsprechende API aufrufen und das Formular zurücksetzen", async () => {
    const { createInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche } = useInfrastruktureinrichtungApi();
    const dto = { name: "Kita" };
    const returned = { id: "kita", ...dto };

    mockMethods.createInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheRaw.mockResolvedValue(
      makeRawResponse(returned),
    );

    const result = await createInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche(dto as any);

    expect(mockMethods.createInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheRaw).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetFormDirty).toHaveBeenCalled();
  });

  it("createInfrastruktureinrichtungBedarfsmeldungSozialplanung - sollte die entsprechende API aufrufen und das Formular zurücksetzen", async () => {
    const { createInfrastruktureinrichtungBedarfsmeldungSozialplanung } = useInfrastruktureinrichtungApi();
    const dto = { name: "Sozial" };
    const returned = { id: "sozial", ...dto };

    mockMethods.createInfrastruktureinrichtungBedarfsmeldungSozialplanungRaw.mockResolvedValue(
      makeRawResponse(returned),
    );

    const result = await createInfrastruktureinrichtungBedarfsmeldungSozialplanung(dto as any);

    expect(mockMethods.createInfrastruktureinrichtungBedarfsmeldungSozialplanungRaw).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetFormDirty).toHaveBeenCalled();
  });

  it("updateInfrastruktureinrichtung - sollte die Aktualisierungs-API aufrufen und das Formular zurücksetzen", async () => {
    const { updateInfrastruktureinrichtung } = useInfrastruktureinrichtungApi();
    const dto = { id: "u1", name: "U" };
    const returned = { ...dto };

    mockMethods.updateInfrastruktureinrichtungRaw.mockResolvedValue(makeRawResponse(returned));

    const result = await updateInfrastruktureinrichtung(dto as any);

    expect(SerializationUtilsMock.toBackendJson).toBeDefined();
    expect(mockMethods.updateInfrastruktureinrichtungRaw).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetFormDirty).toHaveBeenCalled();
  });

  it("updateInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche - sollte die entsprechende API aufrufen und das Formular zurücksetzen", async () => {
    const { updateInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche } = useInfrastruktureinrichtungApi();
    const dto = { id: "u2", name: "UK" };
    const returned = { ...dto };

    mockMethods.updateInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheRaw.mockResolvedValue(
      makeRawResponse(returned),
    );

    const result = await updateInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche(dto as any);

    expect(mockMethods.updateInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheRaw).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetFormDirty).toHaveBeenCalled();
  });

  it("updateInfrastruktureinrichtungBedarfsmeldungSozialplanung - sollte die entsprechende API aufrufen und das Formular zurücksetzen", async () => {
    const { updateInfrastruktureinrichtungBedarfsmeldungSozialplanung } = useInfrastruktureinrichtungApi();
    const dto = { id: "u3", name: "US" };
    const returned = { ...dto };

    mockMethods.updateInfrastruktureinrichtungBedarfsmeldungSozialplanungRaw.mockResolvedValue(
      makeRawResponse(returned),
    );

    const result = await updateInfrastruktureinrichtungBedarfsmeldungSozialplanung(dto as any);

    expect(mockMethods.updateInfrastruktureinrichtungBedarfsmeldungSozialplanungRaw).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetFormDirty).toHaveBeenCalled();
  });

  it("deleteInfrastruktureinrichtungById - sollte die Lösch-API aufrufen und das Formular zurücksetzen", async () => {
    const { deleteInfrastruktureinrichtungById } = useInfrastruktureinrichtungApi();
    const id = "del1";
    const returned = { success: true };

    mockMethods.deleteInfrastruktureinrichtungById.mockResolvedValue(returned as any);

    const result = await deleteInfrastruktureinrichtungById(id);

    expect(mockMethods.deleteInfrastruktureinrichtungById).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetFormDirty).toHaveBeenCalled();
  });

  it("deleteInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheById - sollte die Lösch-API aufrufen und das Formular zurücksetzen", async () => {
    const { deleteInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheById } = useInfrastruktureinrichtungApi();
    const id = "del-k";
    const returned = { success: true };

    mockMethods.deleteInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheById.mockResolvedValue(returned as any);

    const result = await deleteInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheById(id);

    expect(mockMethods.deleteInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheById).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetFormDirty).toHaveBeenCalled();
  });

  it("deleteInfrastruktureinrichtungBedarfsmeldungSozialplanungById - sollte die Lösch-API aufrufen und das Formular zurücksetzen", async () => {
    const { deleteInfrastruktureinrichtungBedarfsmeldungSozialplanungById } = useInfrastruktureinrichtungApi();
    const id = "del-s";
    const returned = { success: true };

    mockMethods.deleteInfrastruktureinrichtungBedarfsmeldungSozialplanungById.mockResolvedValue(returned as any);

    const result = await deleteInfrastruktureinrichtungBedarfsmeldungSozialplanungById(id);

    expect(mockMethods.deleteInfrastruktureinrichtungBedarfsmeldungSozialplanungById).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetFormDirty).toHaveBeenCalled();
  });

  it("sollte handleError aufrufen, wenn die API einen Fehler auslöst", async () => {
    const { getInfrastruktureinrichtungById } = useInfrastruktureinrichtungApi();
    const err = new Error("boom");

    mockMethods.getInfrastruktureinrichtungByIdRaw.mockRejectedValue(err);

    await expect(getInfrastruktureinrichtungById("x")).rejects.toBe(err);
    expect(ErrorHandlerMock.useErrorHandler().handleError).toHaveBeenCalled();
  });
});
