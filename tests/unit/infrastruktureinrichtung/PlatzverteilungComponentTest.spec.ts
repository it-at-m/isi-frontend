import { beforeEach, describe, expect, test, vi } from "vitest";
import { mount, type VueWrapper } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import PlatzverteilungComponent from "@/components/infrastruktureinrichtung/PlatzverteilungComponent.vue";
import { PlanungsbereichArt } from "@/stores/PlanungsbereichStore";
import type { PlatzverteilungEintragDto } from "@/api/api-client/isi-backend";

const mockFormChanged = vi.fn();
const mockLadeAuswahl = vi.fn();

vi.mock("@/composables/SaveLeave", () => ({ useSaveLeave: () => ({ formChanged: mockFormChanged }) }));
vi.mock("@/stores/PlanungsbereichStore", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/stores/PlanungsbereichStore")>()),
  usePlanungsbereichStore: () => ({ ladeAuswahl: mockLadeAuswahl }),
}));

function mountComponent(verteilung: PlatzverteilungEintragDto[] | undefined, isEditable = true): VueWrapper {
  const wrapper: VueWrapper = mount(PlatzverteilungComponent, {
    shallow: true,
    global: { renderStubDefaultSlot: true },
    props: {
      modelValue: verteilung,
      "onUpdate:modelValue": (wert: PlatzverteilungEintragDto[] | undefined) => wrapper.setProps({ modelValue: wert }),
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
  return (wrapper.props() as { modelValue: PlatzverteilungEintragDto[] }).modelValue;
}

describe("PlatzverteilungComponent", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    mockFormChanged.mockReset();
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

  test("Eingabefelder der Tabelle haben einen zugänglichen Namen mit Zeilennummer", () => {
    const wrapper = mountComponent([
      { planungsbereich: "21_45", anteil: 60 },
      { planungsbereich: "22_15", anteil: 40 },
    ]);
    expect(wrapper.find("#test_planungsbereich_1").attributes("aria-label")).toBe("Kitaplanungsbereich, Zeile 2");
    expect(wrapper.find("#test_anteil_1").attributes("aria-label")).toBe("Verteilung der Plätze in Prozent, Zeile 2");
  });

  test("Zeilen direkt bearbeiten, neue Zeile anlegen und löschen", async () => {
    const wrapper = mountComponent([{ planungsbereich: "21_45", anteil: 60 }]);
    const vm = wrapper.vm as any;

    vm.neueZeile();
    await wrapper.vm.$nextTick();
    expect(verteilung(wrapper)).toEqual([
      { planungsbereich: "21_45", anteil: 60 },
      { planungsbereich: "", anteil: 40 },
    ]);

    vm.setPlanungsbereich(1, " 22_15 ");
    await wrapper.vm.$nextTick();
    expect(verteilung(wrapper)[1]).toEqual({ planungsbereich: "22_15", anteil: 40 });
    expect(vm.summeKorrekt).toBe(true);

    vm.setAnteil(0, 50);
    await wrapper.vm.$nextTick();
    expect(verteilung(wrapper)[0]).toEqual({ planungsbereich: "21_45", anteil: 50 });
    expect(vm.summeKorrekt).toBe(false);

    vm.loeschen(1);
    await wrapper.vm.$nextTick();
    expect(verteilung(wrapper)).toEqual([{ planungsbereich: "21_45", anteil: 50 }]);
    expect(mockFormChanged).toHaveBeenCalledTimes(4);
  });

  test("Feldregeln melden doppelte Bereiche und eine falsche Summe", () => {
    const wrapper = mountComponent([
      { planungsbereich: "21_45", anteil: 60 },
      { planungsbereich: "22_15", anteil: 30 },
    ]);
    const vm = wrapper.vm as any;
    const pruefe = (rules: ((wert: string | null) => true | string)[], wert: string | null) =>
      rules.map((rule) => rule(wert)).find((ergebnis) => ergebnis !== true) ?? true;

    expect(pruefe(vm.planungsbereichRules(1), "21_45")).toBe("Bereits in der Verteilung enthalten");
    expect(pruefe(vm.planungsbereichRules(1), "22_15")).toBe(true);
    expect(pruefe(vm.planungsbereichRules(1), null)).toBe("Pflichtfeld");
    expect(vm.anteilRules(0)).toHaveLength(0);
    expect(pruefe(vm.anteilRules(1), "30")).toBe("Die Summe muss 100 % ergeben");
  });

  test("ohne Bearbeitungsrecht werden die Werte nur angezeigt", () => {
    const wrapper = mountComponent([{ planungsbereich: "21_45", anteil: 100 }], false);
    expect(wrapper.find("#test_planungsbereich_text_0").text()).toBe("21_45");
    expect(wrapper.find("#test_anteil_text_0").text()).toBe("100 %");
    expect(wrapper.find("#test_loeschen_0").exists()).toBe(false);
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
