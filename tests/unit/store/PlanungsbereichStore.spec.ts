import { beforeEach, describe, expect, test, vi } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { PlanungsbereichArt, usePlanungsbereichStore } from "@/stores/PlanungsbereichStore";

const mockKita = vi.fn();
const mockGs = vi.fn();

vi.mock("@/api/api-client/isi-geodata-eai", () => ({
  ControllerFrListenAllerGebieteEinesLayersApi: vi.fn().mockImplementation(function () {
    return { getAlleKitaplanungsbereiche: mockKita, getAlleGrundschulsprengel: mockGs };
  }),
}));

vi.mock("@/utils/RequestUtils", () => ({
  default: { getBasicFetchConfigurationForGeodataEai: () => ({}), getGETConfig: () => ({}) },
}));

describe("PlanungsbereichStore", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    mockKita.mockReset();
    mockGs.mockReset();
  });

  test("lädt Kitaplanungsbereiche nur einmal", async () => {
    mockKita.mockResolvedValue([{ kitaPlb: 2145, kitaPlbT: "21_45" }, { kitaPlb: 1 }]);
    const store = usePlanungsbereichStore();

    const [erste, zweite] = await Promise.all([
      store.ladeAuswahl(PlanungsbereichArt.Kitaplanungsbereich),
      store.ladeAuswahl(PlanungsbereichArt.Kitaplanungsbereich),
    ]);
    const dritte = await store.ladeAuswahl(PlanungsbereichArt.Kitaplanungsbereich);

    expect(erste).toEqual([{ value: "21_45", title: "21_45" }]);
    expect(zweite).toEqual(erste);
    expect(dritte).toEqual(erste);
    expect(mockKita).toHaveBeenCalledTimes(1);
  });

  test("Grundschulsprengel zeigen Nummer und Verbundname", async () => {
    mockGs.mockResolvedValue([{ schulnummer: 101, verbundname: "GS Am Platz" }, { schulnummer: 102 }, {}]);
    const store = usePlanungsbereichStore();

    expect(await store.ladeAuswahl(PlanungsbereichArt.Grundschulsprengel)).toEqual([
      { value: "101", title: "101 – GS Am Platz" },
      { value: "102", title: "102" },
    ]);
  });

  test("versucht es bis zu dreimal und wirft dann den Fehler", async () => {
    mockKita.mockRejectedValue(new Error("nicht erreichbar"));
    const store = usePlanungsbereichStore();

    await expect(store.ladeAuswahl(PlanungsbereichArt.Kitaplanungsbereich)).rejects.toThrow("nicht erreichbar");
    expect(mockKita).toHaveBeenCalledTimes(3);
    expect(store.auswahl[PlanungsbereichArt.Kitaplanungsbereich]).toBeUndefined();
  });

  test("zweiter Versuch nach einem Fehler gelingt", async () => {
    mockGs.mockRejectedValueOnce(new Error("keine Session")).mockResolvedValue([{ schulnummer: 7 }]);
    const store = usePlanungsbereichStore();

    expect(await store.ladeAuswahl(PlanungsbereichArt.Grundschulsprengel)).toEqual([{ value: "7", title: "7" }]);
  });
});
