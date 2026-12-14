import { beforeEach, describe, expect, test, vi } from "vitest";
import { mount, type VueWrapper } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import PlatzverteilungComponent from "@/components/infrastruktureinrichtung/PlatzverteilungComponent.vue";
import { PlanungsbereichArt } from "@/stores/PlanungsbereichStore";
import type { PlatzverteilungEintragDto } from "@/api/api-client/isi-backend";

const mockFormChanged = vi.fn();
const mockToastError = vi.fn();
const mockLadeAuswahl = vi.fn();

vi.mock("@/composables/SaveLeave", () => ({ useSaveLeave: () => ({ formChanged: mockFormChanged }) }));
vi.mock("vue-toastification", () => ({ useToast: () => ({ error: mockToastError }) }));
vi.mock("@/stores/PlanungsbereichStore", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/stores/PlanungsbereichStore")>()),
  usePlanungsbereichStore: () => ({ ladeAuswahl: mockLadeAuswahl }),
}));

function mountComponent(verteilung: PlatzverteilungEintragDto[] | undefined, isEditable = true): VueWrapper {
  const wrapper: VueWrapper = mount(PlatzverteilungComponent, {
    shallow: true,
    props: {
      modelValue: verteilung,
      "onUpdate:modelValue": (wert: PlatzverteilungEintragDto[]) => wrapper.setProps({ modelValue: wert }),
      art: PlanungsbereichArt.Kitaplanungsbereich,
      bezeichnung: "der Kinderkrippenplätze",
      eigenerPlanungsbereich: "21_45",
      isEditable,
      idPrefix: "test",
    },
  });
  return wrapper;
}

function verteilung(wrapper: VueWrapper): PlatzverteilungEintragDto[] {
  return wrapper.props("modelValue") as PlatzverteilungEintragDto[];
}

describe("PlatzverteilungComponent", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    mockFormChanged.mockReset();
    mockToastError.mockReset();
    mockLadeAuswahl.mockReset().mockResolvedValue([{ value: "22_15", title: "22_15" }]);
  });

  test("lädt die Auswahl nur, wenn das Formular bearbeitbar ist", () => {
    mountComponent([]);
    expect(mockLadeAuswahl).toHaveBeenCalledWith(PlanungsbereichArt.Kitaplanungsbereich);
    mockLadeAuswahl.mockClear();
    mountComponent([], false);
    expect(mockLadeAuswahl).not.toHaveBeenCalled();
  });

  test("Aktivieren beginnt mit dem eigenen Planungsbereich zu 100 %, Deaktivieren leert die Verteilung", async () => {
    const wrapper = mountComponent([]);
    const vm = wrapper.vm as any;

    vm.setVerteilungAktiv(true);
    await wrapper.vm.$nextTick();
    expect(verteilung(wrapper)).toEqual([{ planungsbereich: "21_45", anteil: 100 }]);
    expect(vm.summeKorrekt).toBe(true);

    vm.setVerteilungAktiv(false);
    await wrapper.vm.$nextTick();
    expect(verteilung(wrapper)).toEqual([]);
    expect(vm.verteilungAktiv).toBe(false);
    expect(mockFormChanged).toHaveBeenCalledTimes(2);
  });

  test("neue Zeile übernehmen, bestehende Zeile ändern und löschen", async () => {
    const wrapper = mountComponent([{ planungsbereich: "21_45", anteil: 60 }]);
    const vm = wrapper.vm as any;

    vm.neueZeile();
    expect(vm.entwurf.anteil).toBe(40);
    vm.entwurf.planungsbereich = "22_15";
    vm.uebernehmen();
    await wrapper.vm.$nextTick();
    expect(verteilung(wrapper)).toEqual([
      { planungsbereich: "21_45", anteil: 60 },
      { planungsbereich: "22_15", anteil: 40 },
    ]);
    expect(vm.bearbeiteteZeile).toBeNull();

    vm.bearbeiten(0);
    vm.entwurf.anteil = 50;
    vm.uebernehmen();
    await wrapper.vm.$nextTick();
    expect(verteilung(wrapper)[0]).toEqual({ planungsbereich: "21_45", anteil: 50 });
    expect(vm.summeKorrekt).toBe(false);

    vm.loeschen(1);
    await wrapper.vm.$nextTick();
    expect(verteilung(wrapper)).toEqual([{ planungsbereich: "21_45", anteil: 50 }]);
  });

  test("ungültiger Eintrag wird nicht übernommen", async () => {
    const wrapper = mountComponent([{ planungsbereich: "21_45", anteil: 60 }]);
    const vm = wrapper.vm as any;

    vm.neueZeile();
    vm.entwurf.planungsbereich = "21_45";
    vm.uebernehmen();
    await wrapper.vm.$nextTick();

    expect(mockToastError).toHaveBeenCalledWith("Der Planungsbereich 21_45 ist bereits in der Verteilung enthalten");
    expect(verteilung(wrapper)).toHaveLength(1);
    expect(vm.bearbeiteteZeile).toBe(1);

    vm.abbrechen();
    await wrapper.vm.$nextTick();
    expect(vm.zeilen).toHaveLength(1);
  });

  test("gespeicherte Bereiche bleiben auswählbar, auch wenn die Liste sie nicht enthält", async () => {
    const wrapper = mountComponent([{ planungsbereich: "99_99", anteil: 100 }]);
    await vi.waitFor(() => expect((wrapper.vm as any).auswahl).toHaveLength(1));
    const werte = (wrapper.vm as any).auswahlMitAktuellenWerten.map((eintrag: { value: string }) => eintrag.value);
    expect(werte).toEqual(["99_99", "21_45", "22_15"]);
  });

  test("Fehler beim Laden der Liste wird als Hinweis gemerkt", async () => {
    mockLadeAuswahl.mockRejectedValue(new Error("nicht erreichbar"));
    const wrapper = mountComponent([]);
    await vi.waitFor(() => expect((wrapper.vm as any).auswahlFehler).toBe(true));
  });
});
