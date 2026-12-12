import { beforeEach, describe, expect, test, vi } from "vitest";
import { mount, type VueWrapper } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import { Userinfo } from "@/types/common/Userinfo";
import { useUserinfoStore } from "@/stores/Userinfostore";
import Main from "@/views/Main.vue";
import UebersichtPanel from "@/components/startseite/UebersichtPanel.vue";
import { HINWEIS_SUCHE_STARTEN, useSearchStore } from "@/stores/SearchStore";
import {
  STARTSEITE_ABFRAGEERSTELLUNG,
  STARTSEITE_ANWENDER,
  STARTSEITE_BEDARFSMELDUNG,
  STARTSEITE_SACHBEARBEITUNG,
} from "@/utils/StartseitenKonfiguration";

vi.mock("vue-router", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

function setRoles(roles: Array<string>): void {
  const userinfo = new Userinfo();
  userinfo.roles = roles;
  userinfo.givenname = "Simon";
  useUserinfoStore().setUserinfo(userinfo);
}

describe("StartseiteTest.spec.ts", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  describe("Rollenweiche der Startseite", () => {
    test("zeigt Abfrageerstellern die personalisierte Startseite der Abfrageerstellung", () => {
      setRoles(["abfrageerstellung"]);
      const wrapper: VueWrapper = mount(Main, { shallow: true });
      const startseite = wrapper.findComponent({ name: "StartseitePersonalisiert" });
      expect(startseite.exists()).toBe(true);
      expect(startseite.props("konfiguration")).toBe(STARTSEITE_ABFRAGEERSTELLUNG);
      expect(wrapper.findComponent({ name: "StartseiteStandard" }).exists()).toBe(false);
    });

    test("zeigt der Sachbearbeitung die personalisierte Startseite der Sachbearbeitung", () => {
      setRoles(["sachbearbeitung"]);
      const wrapper: VueWrapper = mount(Main, { shallow: true });
      const startseite = wrapper.findComponent({ name: "StartseitePersonalisiert" });
      expect(startseite.exists()).toBe(true);
      expect(startseite.props("konfiguration")).toBe(STARTSEITE_SACHBEARBEITUNG);
      expect(wrapper.findComponent({ name: "StartseiteStandard" }).exists()).toBe(false);
    });

    test("zeigt bei Mischrollen die Startseite der Sachbearbeitung mit den Neuanlagen beider Rollen", () => {
      setRoles(["sachbearbeitung", "abfrageerstellung"]);
      const wrapper: VueWrapper = mount(Main, { shallow: true });
      const konfiguration = wrapper.findComponent({ name: "StartseitePersonalisiert" }).props("konfiguration");
      expect(konfiguration.schnellfilterOptionen).toBe(STARTSEITE_SACHBEARBEITUNG.schnellfilterOptionen);
      expect(konfiguration.neuanlageOptionen).toEqual([
        ...STARTSEITE_SACHBEARBEITUNG.neuanlageOptionen,
        ...STARTSEITE_ABFRAGEERSTELLUNG.neuanlageOptionen,
      ]);
    });

    test("zeigt Administratoren die personalisierte Startseite der Sachbearbeitung", () => {
      setRoles(["admin"]);
      const wrapper: VueWrapper = mount(Main, { shallow: true });
      const startseite = wrapper.findComponent({ name: "StartseitePersonalisiert" });
      expect(startseite.exists()).toBe(true);
      expect(startseite.props("konfiguration")).toBe(STARTSEITE_SACHBEARBEITUNG);
      expect(wrapper.findComponent({ name: "StartseiteStandard" }).exists()).toBe(false);
    });

    test("zeigt Administratoren mit weiteren Rollen die Startseite der Sachbearbeitung", () => {
      setRoles(["admin", "bedarfsmeldung_kita", "abfrageerstellung"]);
      const wrapper: VueWrapper = mount(Main, { shallow: true });
      const konfiguration = wrapper.findComponent({ name: "StartseitePersonalisiert" }).props("konfiguration");
      expect(konfiguration.schnellfilterOptionen).toBe(STARTSEITE_SACHBEARBEITUNG.schnellfilterOptionen);
      expect(konfiguration.getSuchkriterien).toBe(STARTSEITE_SACHBEARBEITUNG.getSuchkriterien);
    });

    test.each([
      "bedarfsmeldung_kita",
      "bedarfsmeldung_schule",
      "bedarfsmeldung_sozialplanung",
      "flaechenbedarfsmeldung",
    ])("zeigt der Bedarfsmeldungsrolle '%s' die personalisierte Startseite der Bedarfsmeldung", (rolle) => {
      setRoles([rolle]);
      const wrapper: VueWrapper = mount(Main, { shallow: true });
      const startseite = wrapper.findComponent({ name: "StartseitePersonalisiert" });
      expect(startseite.exists()).toBe(true);
      expect(startseite.props("konfiguration")).toBe(STARTSEITE_BEDARFSMELDUNG);
      expect(wrapper.findComponent({ name: "StartseiteStandard" }).exists()).toBe(false);
    });

    test("zeigt Nutzern mit ausschließlich der Rolle Anwender die personalisierte Startseite der Nutzer", () => {
      setRoles(["anwender"]);
      const wrapper: VueWrapper = mount(Main, { shallow: true });
      const startseite = wrapper.findComponent({ name: "StartseitePersonalisiert" });
      expect(startseite.exists()).toBe(true);
      expect(startseite.props("konfiguration")).toBe(STARTSEITE_ANWENDER);
    });

    test("zeigt Anwendern mit einer weiteren Rolle die Startseite der weiteren Rolle", () => {
      setRoles(["anwender", "abfrageerstellung"]);
      const wrapper: VueWrapper = mount(Main, { shallow: true });
      expect(wrapper.findComponent({ name: "StartseitePersonalisiert" }).props("konfiguration")).toBe(
        STARTSEITE_ABFRAGEERSTELLUNG,
      );
    });

    test("lässt die Startseite für alle anderen Rollen unverändert", () => {
      setRoles(["bedarfsmeldung"]);
      const wrapper: VueWrapper = mount(Main, { shallow: true });
      expect((wrapper.vm as any).startseitenKonfiguration).toBeUndefined();
      expect(wrapper.findComponent({ name: "StartseiteStandard" }).exists()).toBe(true);
      expect(wrapper.findComponent({ name: "StartseitePersonalisiert" }).exists()).toBe(false);
    });

    test("zeigt ohne geladene Nutzerinformationen die bisherige Startseite", () => {
      const wrapper: VueWrapper = mount(Main, { shallow: true });
      expect(wrapper.findComponent({ name: "StartseiteStandard" }).exists()).toBe(true);
    });
  });

  describe("UebersichtPanel", () => {
    test("zeigt standardmäßig die Kartenansicht mit Vergrößern-Möglichkeit", () => {
      const wrapper: VueWrapper = mount(UebersichtPanel, { shallow: true });
      expect((wrapper.vm as any).ansicht).toBe("KARTE");
      const karte = wrapper.findComponent({ name: "SearchResultCityMap" });
      expect(karte.exists()).toBe(true);
      expect(karte.props("expandable")).toBe(true);
      expect(wrapper.findComponent({ name: "SearchResultList" }).exists()).toBe(false);
    });

    test("schaltet auf die Listenansicht um", async () => {
      const wrapper: VueWrapper = mount(UebersichtPanel, { shallow: true });
      (wrapper.vm as any).ansicht = "LISTE";
      await wrapper.vm.$nextTick();
      expect(wrapper.findComponent({ name: "SearchResultList" }).exists()).toBe(true);
      expect(wrapper.findComponent({ name: "SearchResultCityMap" }).exists()).toBe(false);
    });

    test("enthält eine eigene Suchleiste", () => {
      const wrapper: VueWrapper = mount(UebersichtPanel, { shallow: true });
      expect(wrapper.findComponent({ name: "SearchInputField" }).exists()).toBe(true);
    });

    test("zeigt über der Karte ohne Filter vor der ersten Suche einen Hinweis in einer Info-Box an", () => {
      const wrapper: VueWrapper = mount(UebersichtPanel, {
        shallow: true,
        global: { renderStubDefaultSlot: true },
      });
      const hinweis = wrapper.findComponent({ name: "VAlert" });
      expect(hinweis.props("type")).toBe("info");
      expect(hinweis.text()).toBe(HINWEIS_SUCHE_STARTEN);
    });

    test("blendet den Hinweis aus, sobald gesucht wurde", async () => {
      const wrapper: VueWrapper = mount(UebersichtPanel, { shallow: true });
      useSearchStore().setSearchResults({ searchResults: [], page: 1, numberOfPages: 0 });
      await wrapper.vm.$nextTick();
      expect(wrapper.find("#uebersicht_suchhinweis").exists()).toBe(false);
    });

    test("blendet den Hinweis aus, sobald ein Filter aktiv ist", async () => {
      const wrapper: VueWrapper = mount(UebersichtPanel, { shallow: true });
      useSearchStore().setFilterActive(true);
      await wrapper.vm.$nextTick();
      expect(wrapper.find("#uebersicht_suchhinweis").exists()).toBe(false);
    });

    test("zeigt den Hinweis in der Listenansicht nicht zusätzlich über der Liste an", async () => {
      const wrapper: VueWrapper = mount(UebersichtPanel, { shallow: true });
      (wrapper.vm as any).ansicht = "LISTE";
      await wrapper.vm.$nextTick();
      expect(wrapper.find("#uebersicht_suchhinweis").exists()).toBe(false);
    });
  });
});
