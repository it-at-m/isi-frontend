import { vi, describe, it, expect, beforeEach } from "vitest";

// Die Abhängigkeiten müssen zuerst gemockt werden.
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

vi.mock("@/composables/SaveLeave", () => {
  const resetCommentDirty = vi.fn();

  return {
    useSaveLeave: () => ({ resetCommentDirty }),
  };
});

vi.mock("@/composables/requests/ErrorHandler", () => {
  const handleError = vi.fn((e: unknown) => e);

  return {
    useErrorHandler: () => ({ handleError }),
  };
});

// Backend-Client mocken.
vi.mock("@/api/api-client/isi-backend", () => {
  const methods = {
    getKommentareForBauvorhaben: vi.fn(),
    getKommentareForInfrastruktureinrichtung: vi.fn(),
    createKommentarForBauvorhaben: vi.fn(),
    createKommentarForInfrastruktureinrichtung: vi.fn(),
    createKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche: vi.fn(),
    createKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung: vi.fn(),
    updateKommentarForBauvorhaben: vi.fn(),
    updateKommentarForInfrastruktureinrichtung: vi.fn(),
    updateKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche: vi.fn(),
    updateKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung: vi.fn(),
    deleteKommentarForBauvorhaben: vi.fn(),
    deleteKommentarForInfrastruktureinrichtung: vi.fn(),
    deleteKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche: vi.fn(),
    deleteKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung: vi.fn(),
  };

  class KommentareApi {
    constructor() {
      Object.assign(this, methods);
    }
  }

  return {
    KommentareApi,
    __mocks: { methods },
  } as any;
});

// Referenzen auf die importierten Mocks und das zu testende Composable
let RequestUtilsMock: any;
let SaveLeaveMock: any;
let ErrorHandlerMock: any;
let IsiBackendMock: any;
let mockMethods: any;
let useKommentarApi: any;

beforeEach(async () => {
  vi.clearAllMocks();

  RequestUtilsMock = await vi.importMock("@/utils/RequestUtils");
  SaveLeaveMock = await vi.importMock("@/composables/SaveLeave");
  ErrorHandlerMock = await vi.importMock("@/composables/requests/ErrorHandler");
  IsiBackendMock = await vi.importMock("@/api/api-client/isi-backend");

  mockMethods = IsiBackendMock.__mocks.methods;

  const mod = await import("@/composables/requests/KommentarApi");
  useKommentarApi = mod.useKommentarApi;
});

// --- Tests ---
describe("useKommentarApi", () => {
  it("getKommentareForBauvorhaben sollte die API aufrufen und die Kommentare zurückgeben", async () => {
    const { getKommentareForBauvorhaben } = useKommentarApi();
    const id = "bv1";
    const returned = [{ id: "k1", text: "a" }];

    mockMethods.getKommentareForBauvorhaben.mockResolvedValue(returned);

    const result = await getKommentareForBauvorhaben(id);

    expect(mockMethods.getKommentareForBauvorhaben).toHaveBeenCalled();
    expect(result).toEqual(returned);
  });

  it("getKommentareForInfrastruktureinrichtung sollte die API aufrufen und die Kommentare zurückgeben", async () => {
    const { getKommentareForInfrastruktureinrichtung } = useKommentarApi();
    const id = "inf1";
    const returned = [{ id: "k2", text: "b" }];

    mockMethods.getKommentareForInfrastruktureinrichtung.mockResolvedValue(returned);

    const result = await getKommentareForInfrastruktureinrichtung(id);

    expect(mockMethods.getKommentareForInfrastruktureinrichtung).toHaveBeenCalled();
    expect(result).toEqual(returned);
  });

  it("createKommentarForBauvorhaben ruft API auf und setzt resetCommentDirty", async () => {
    const { createKommentarForBauvorhaben } = useKommentarApi();
    const dto = { text: "new" };
    const returned = { id: "c1", ...dto };

    mockMethods.createKommentarForBauvorhaben.mockResolvedValue(returned);

    const result = await createKommentarForBauvorhaben(dto as any);

    expect(mockMethods.createKommentarForBauvorhaben).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetCommentDirty).toHaveBeenCalled();
  });

  it("createKommentarForInfrastruktureinrichtung ruft API auf und setzt resetCommentDirty", async () => {
    const { createKommentarForInfrastruktureinrichtung } = useKommentarApi();
    const dto = { text: "new2" };
    const returned = { id: "c2", ...dto };

    mockMethods.createKommentarForInfrastruktureinrichtung.mockResolvedValue(returned);

    const result = await createKommentarForInfrastruktureinrichtung(dto as any);

    expect(mockMethods.createKommentarForInfrastruktureinrichtung).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetCommentDirty).toHaveBeenCalled();
  });

  it("createKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche ruft API auf und setzt resetCommentDirty", async () => {
    const { createKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche } = useKommentarApi();
    const dto = { text: "kita" };
    const returned = { id: "c3", ...dto };

    mockMethods.createKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche.mockResolvedValue(returned);

    const result = await createKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche(dto as any);

    expect(mockMethods.createKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetCommentDirty).toHaveBeenCalled();
  });

  it("createKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung ruft API auf und setzt resetCommentDirty", async () => {
    const { createKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung } = useKommentarApi();
    const dto = { text: "soz" };
    const returned = { id: "c4", ...dto };

    mockMethods.createKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung.mockResolvedValue(returned);

    const result = await createKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung(dto as any);

    expect(mockMethods.createKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetCommentDirty).toHaveBeenCalled();
  });

  it("updateKommentarForBauvorhaben ruft API auf und setzt resetCommentDirty", async () => {
    const { updateKommentarForBauvorhaben } = useKommentarApi();
    const dto = { id: "u1", text: "up" };
    const returned = { ...dto };

    mockMethods.updateKommentarForBauvorhaben.mockResolvedValue(returned);

    const result = await updateKommentarForBauvorhaben(dto as any);

    expect(mockMethods.updateKommentarForBauvorhaben).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetCommentDirty).toHaveBeenCalled();
  });

  it("updateKommentarForInfrastruktureinrichtung ruft API auf und setzt resetCommentDirty", async () => {
    const { updateKommentarForInfrastruktureinrichtung } = useKommentarApi();
    const dto = { id: "u2", text: "up2" };
    const returned = { ...dto };

    mockMethods.updateKommentarForInfrastruktureinrichtung.mockResolvedValue(returned);

    const result = await updateKommentarForInfrastruktureinrichtung(dto as any);

    expect(mockMethods.updateKommentarForInfrastruktureinrichtung).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetCommentDirty).toHaveBeenCalled();
  });

  it("updateKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche ruft API auf und setzt resetCommentDirty", async () => {
    const { updateKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche } = useKommentarApi();
    const dto = { id: "u3", text: "up3" };
    const returned = { ...dto };

    mockMethods.updateKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche.mockResolvedValue(returned);

    const result = await updateKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche(dto as any);

    expect(mockMethods.updateKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetCommentDirty).toHaveBeenCalled();
  });

  it("updateKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung ruft API auf und setzt resetCommentDirty", async () => {
    const { updateKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung } = useKommentarApi();
    const dto = { id: "u4", text: "up4" };
    const returned = { ...dto };

    mockMethods.updateKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung.mockResolvedValue(returned);

    const result = await updateKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung(dto as any);

    expect(mockMethods.updateKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetCommentDirty).toHaveBeenCalled();
  });

  it("deleteKommentarForBauvorhaben ruft API auf und setzt resetCommentDirty", async () => {
    const { deleteKommentarForBauvorhaben } = useKommentarApi();
    const id = "d1";
    const returned = {};

    mockMethods.deleteKommentarForBauvorhaben.mockResolvedValue(returned);

    const result = await deleteKommentarForBauvorhaben(id);

    expect(mockMethods.deleteKommentarForBauvorhaben).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetCommentDirty).toHaveBeenCalled();
  });

  it("deleteKommentarForInfrastruktureinrichtung ruft API auf und setzt resetCommentDirty", async () => {
    const { deleteKommentarForInfrastruktureinrichtung } = useKommentarApi();
    const id = "d2";
    const returned = {};

    mockMethods.deleteKommentarForInfrastruktureinrichtung.mockResolvedValue(returned);

    const result = await deleteKommentarForInfrastruktureinrichtung(id);

    expect(mockMethods.deleteKommentarForInfrastruktureinrichtung).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetCommentDirty).toHaveBeenCalled();
  });

  it("deleteKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche ruft API auf und setzt resetCommentDirty", async () => {
    const { deleteKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche } = useKommentarApi();
    const id = "d3";
    const returned = {};

    mockMethods.deleteKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche.mockResolvedValue(returned);

    const result = await deleteKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche(id);

    expect(mockMethods.deleteKommentarForInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetCommentDirty).toHaveBeenCalled();
  });

  it("deleteKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung ruft API auf und setzt resetCommentDirty", async () => {
    const { deleteKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung } = useKommentarApi();
    const id = "d4";
    const returned = {};

    mockMethods.deleteKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung.mockResolvedValue(returned);

    const result = await deleteKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung(id);

    expect(mockMethods.deleteKommentarForInfrastruktureinrichtungBedarfsmeldungSozialplanung).toHaveBeenCalled();
    expect(result).toEqual(returned);
    expect(SaveLeaveMock.useSaveLeave().resetCommentDirty).toHaveBeenCalled();
  });

  it("sollte handleError aufrufen, wenn die API einen Fehler auslöst", async () => {
    const { getKommentareForBauvorhaben } = useKommentarApi();
    const err = new Error("boom");

    mockMethods.getKommentareForBauvorhaben.mockRejectedValue(err);

    await expect(getKommentareForBauvorhaben("x")).rejects.toBe(err);
    expect(ErrorHandlerMock.useErrorHandler().handleError).toHaveBeenCalled();
  });
});
