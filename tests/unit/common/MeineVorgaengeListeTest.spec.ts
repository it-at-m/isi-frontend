import { beforeEach, describe, expect, test, vi } from "vitest";
import { flushPromises, mount, type VueWrapper } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import { StatusAbfrage } from "@/api/api-client/isi-backend";
import MeineVorgaengeListe from "@/components/startseite/MeineVorgaengeListe.vue";
import { useStartseitenEinstellungStore } from "@/stores/StartseitenEinstellungStore";
import {
  STARTSEITE_ABFRAGEERSTELLUNG,
  STARTSEITE_ANWENDER,
  STARTSEITE_SACHBEARBEITUNG,
  type StartseitenKonfiguration,
} from "@/utils/StartseitenKonfiguration";

const mockSearchForEntities = vi.fn();
const mockGetStartseitenEinstellung = vi.fn();
const mockPush = vi.fn();

vi.mock("@/composables/requests/search/SearchApi", () => ({
  useSearchApi: () => ({ searchForEntities: mockSearchForEntities }),
}));

vi.mock("@/composables/requests/startseite/StartseitenEinstellungApi", () => ({
  useStartseitenEinstellungApi: () => ({ getStartseitenEinstellung: mockGetStartseitenEinstellung }),
}));

vi.mock("vue-router", () => ({
  useRouter: () => ({ push: mockPush }),
}));

let wrapper: VueWrapper;

function mountComponent(konfiguration: StartseitenKonfiguration = STARTSEITE_ABFRAGEERSTELLUNG): VueWrapper {
  return mount(MeineVorgaengeListe, { shallow: true, props: { konfiguration } });
}

describe("MeineVorgaengeListeTest.spec.ts", () => {
  beforeEach(async () => {
    setActivePinia(createPinia());
    mockSearchForEntities.mockReset();
    mockGetStartseitenEinstellung.mockReset();
    mockPush.mockReset();
    mockSearchForEntities.mockResolvedValue({ searchResults: [], numberOfPages: 0, page: 1 });
    mockGetStartseitenEinstellung.mockRejectedValue(new Error("keine Einstellungen"));
    wrapper = mountComponent();
    await wrapper.vm.$nextTick();
  });

  describe("createSearchQuery", () => {
    test("schränkt serverseitig auf die eigenen Abfragen ein", () => {
      const vm = wrapper.vm as any;
      const query = vm.createSearchQuery(1);
      expect(query.filterNurEigeneAbfragen).toBe(true);
    });

    test("durchsucht ausschließlich die drei Abfragearten", () => {
      const vm = wrapper.vm as any;
      const query = vm.createSearchQuery(1);
      expect(query.selectBauleitplanverfahren).toBe(true);
      expect(query.selectBaugenehmigungsverfahren).toBe(true);
      expect(query.selectWeiteresVerfahren).toBe(true);
      expect(query.selectBauvorhaben).toBe(false);
      expect(query.selectGrundschule).toBe(false);
      expect(query.selectGsNachmittagBetreuung).toBe(false);
      expect(query.selectHausFuerKinder).toBe(false);
      expect(query.selectHort).toBe(false);
      expect(query.selectTagesheim).toBe(false);
      expect(query.selectKindergarten).toBe(false);
      expect(query.selectKinderkrippe).toBe(false);
      expect(query.selectMittelschule).toBe(false);
      expect(query.selectNachbarschaftstreff).toBe(false);
    });

    test("setzt für 'Alle Vorgänge' keinen Statusfilter", () => {
      const vm = wrapper.vm as any;
      expect(vm.createSearchQuery(1).filterStatusAbfrage).toBeUndefined();
    });

    test("übernimmt den Schnellfilter in filterStatusAbfrage", async () => {
      const vm = wrapper.vm as any;
      vm.schnellfilter = "ZUR_BEARBEITUNG";
      await wrapper.vm.$nextTick();
      expect(vm.createSearchQuery(1).filterStatusAbfrage).toEqual([StatusAbfrage.EinplanungBedarfe]);
    });

    test("beschränkt 'Entwürfe' auf die eigenen Abfragen im Status ANGELEGT", async () => {
      const vm = wrapper.vm as any;
      vm.schnellfilter = "ENTWUERFE";
      await wrapper.vm.$nextTick();
      const query = vm.createSearchQuery(1);
      expect(query.filterStatusAbfrage).toEqual([StatusAbfrage.Angelegt]);
      expect(query.filterNurEigeneAbfragen).toBe(true);
    });

    test("sortiert die Bearbeitungsfrist aufsteigend, die übrigen Kriterien absteigend", async () => {
      const vm = wrapper.vm as any;
      vm.sortierung = "FRIST_BEARBEITUNG";
      await wrapper.vm.$nextTick();
      let query = vm.createSearchQuery(1);
      expect(query.sortBy).toBe("FRIST_BEARBEITUNG");
      expect(query.sortOrder).toBe("ASC");

      vm.sortierung = "LAST_MODIFIED_DATE_TIME";
      await wrapper.vm.$nextTick();
      query = vm.createSearchQuery(1);
      expect(query.sortBy).toBe("LAST_MODIFIED_DATE_TIME");
      expect(query.sortOrder).toBe("DESC");
    });

    test("übernimmt die angeforderte Seite", () => {
      const vm = wrapper.vm as any;
      expect(vm.createSearchQuery(3).page).toBe(3);
    });
  });

  describe("Laden der Vorgänge", () => {
    test("lädt beim Mounten einmalig", () => {
      expect(mockSearchForEntities).toHaveBeenCalledTimes(1);
    });

    test("löst bei Wechsel des Schnellfilters einen neuen Request aus", async () => {
      const vm = wrapper.vm as any;
      mockSearchForEntities.mockClear();
      vm.schnellfilter = "ABGESCHLOSSEN";
      await wrapper.vm.$nextTick();
      expect(mockSearchForEntities).toHaveBeenCalledTimes(1);
      expect(mockSearchForEntities.mock.calls[0][0].filterStatusAbfrage).toEqual([
        StatusAbfrage.ErledigtMitFachreferat,
        StatusAbfrage.ErledigtOhneFachreferat,
      ]);
    });

    test("löst bei Wechsel der Sortierung einen neuen Request aus", async () => {
      const vm = wrapper.vm as any;
      mockSearchForEntities.mockClear();
      vm.sortierung = "FRIST_BEARBEITUNG";
      await wrapper.vm.$nextTick();
      expect(mockSearchForEntities).toHaveBeenCalledTimes(1);
      expect(mockSearchForEntities.mock.calls[0][0].sortBy).toBe("FRIST_BEARBEITUNG");
    });

    test("übernimmt die Suchergebnisse in die Liste", async () => {
      const vm = wrapper.vm as any;
      mockSearchForEntities.mockResolvedValue({
        searchResults: [{ id: "abfrage-1", name: "Osterangerstraße 3" }],
        numberOfPages: 1,
        page: 1,
      });
      await vm.loadVorgaenge();
      expect(vm.vorgaenge).toHaveLength(1);
      expect(vm.vorgaenge[0].id).toBe("abfrage-1");
    });

    test("zeigt einen Hinweis, wenn keine Vorgänge gefunden wurden", () => {
      expect((wrapper.vm as any).vorgaenge).toHaveLength(0);
      expect(wrapper.find("#meine_vorgaenge_leer").exists()).toBe(true);
      const mitInhalt = mount(MeineVorgaengeListe, {
        shallow: true,
        props: { konfiguration: STARTSEITE_ABFRAGEERSTELLUNG },
        global: { renderStubDefaultSlot: true },
      });
      expect(mitInhalt.find("#meine_vorgaenge_leer").text()).toBe("Keine Vorgänge gefunden");
      expect(wrapper.find("#meine_vorgaenge_liste").exists()).toBe(false);
    });

    test("lädt keine weitere Seite nach, solange die neue erste Seite noch lädt", async () => {
      const vm = wrapper.vm as any;
      mockSearchForEntities.mockResolvedValue({ searchResults: [{ id: "abfrage-1" }], numberOfPages: 3, page: 1 });
      await vm.loadVorgaenge();
      expect(vm.numberOfPages).toBe(3);

      let ersteSeiteLiefern: (value: unknown) => void = () => {};
      mockSearchForEntities.mockClear();
      mockSearchForEntities.mockReturnValueOnce(new Promise((resolve) => (ersteSeiteLiefern = resolve)));
      const laden = vm.loadVorgaenge();
      vm.loadAndAppendNextPage();
      await flushPromises();

      expect(mockSearchForEntities).toHaveBeenCalledTimes(1);
      expect(mockSearchForEntities.mock.calls[0][0].page).toBe(1);

      ersteSeiteLiefern({ searchResults: [{ id: "abfrage-2" }], numberOfPages: 2, page: 1 });
      await laden;
      expect(vm.numberOfPages).toBe(2);
    });

    test("zeigt die Liste statt des Hinweises, sobald Vorgänge vorhanden sind", async () => {
      const vm = wrapper.vm as any;
      mockSearchForEntities.mockResolvedValue({
        searchResults: [{ id: "abfrage-1", name: "Osterangerstraße 3" }],
        numberOfPages: 1,
        page: 1,
      });
      await vm.loadVorgaenge();
      await wrapper.vm.$nextTick();
      expect(wrapper.find("#meine_vorgaenge_liste").exists()).toBe(true);
      expect(wrapper.find("#meine_vorgaenge_leer").exists()).toBe(false);
    });
  });

  describe("Veraltete Antworten", () => {
    test("verwirft die Antwort einer überholten Filtergeneration", async () => {
      const vm = wrapper.vm as any;
      let langsamAufloesen: (wert: unknown) => void = () => undefined;
      mockSearchForEntities.mockImplementationOnce(() => new Promise((resolve) => (langsamAufloesen = resolve)));
      const langsamerLauf = vm.loadVorgaenge();

      mockSearchForEntities.mockResolvedValue({
        searchResults: [{ id: "neu", name: "Neue Auswahl" }],
        numberOfPages: 1,
        page: 1,
      });
      await vm.loadVorgaenge();

      langsamAufloesen({ searchResults: [{ id: "alt", name: "Alte Auswahl" }], numberOfPages: 9, page: 1 });
      await langsamerLauf;

      expect(vm.vorgaenge).toHaveLength(1);
      expect(vm.vorgaenge[0].id).toBe("neu");
      expect(vm.numberOfPages).not.toBe(9);
    });

    test("hängt keine Folgeseite einer überholten Generation an", async () => {
      const vm = wrapper.vm as any;
      mockSearchForEntities.mockResolvedValue({
        searchResults: [{ id: "seite-1" }],
        numberOfPages: 2,
        page: 1,
      });
      await vm.loadVorgaenge();

      let langsamAufloesen: (wert: unknown) => void = () => undefined;
      mockSearchForEntities.mockImplementationOnce(() => new Promise((resolve) => (langsamAufloesen = resolve)));
      vm.loadAndAppendNextPage();
      // Der Mutex wird asynchron erworben; erst danach greift der noch offene Request.
      await new Promise((resolve) => setTimeout(resolve, 0));

      mockSearchForEntities.mockResolvedValue({
        searchResults: [{ id: "neu" }],
        numberOfPages: 1,
        page: 1,
      });
      await vm.loadVorgaenge();

      langsamAufloesen({ searchResults: [{ id: "seite-2-veraltet" }], numberOfPages: 2, page: 2 });
      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(vm.vorgaenge.map((v: any) => v.id)).toEqual(["neu"]);
    });
  });

  describe("Fehlerbehandlung", () => {
    test("lässt einen fehlgeschlagenen Folgeseiten-Request nicht unbehandelt", async () => {
      const vm = wrapper.vm as any;
      mockSearchForEntities.mockResolvedValue({ searchResults: [{ id: "a" }], numberOfPages: 2, page: 1 });
      await vm.loadVorgaenge();

      mockSearchForEntities.mockRejectedValueOnce(new Error("Netzwerkfehler"));
      expect(() => vm.loadAndAppendNextPage()).not.toThrow();
      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(vm.vorgaenge.map((v: any) => v.id)).toEqual(["a"]);
    });

    test("gibt den Mutex nach einem Fehler wieder frei", async () => {
      const vm = wrapper.vm as any;
      mockSearchForEntities.mockResolvedValue({ searchResults: [{ id: "a" }], numberOfPages: 2, page: 1 });
      await vm.loadVorgaenge();

      mockSearchForEntities.mockRejectedValueOnce(new Error("Netzwerkfehler"));
      vm.loadAndAppendNextPage();
      await new Promise((resolve) => setTimeout(resolve, 0));

      mockSearchForEntities.mockResolvedValue({ searchResults: [{ id: "b" }], numberOfPages: 2, page: 2 });
      vm.loadAndAppendNextPage();
      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(vm.vorgaenge.map((v: any) => v.id)).toEqual(["a", "b"]);
    });
  });

  describe("Weitere Seiten", () => {
    test("bietet 'Mehr laden' an, solange weitere Seiten existieren", async () => {
      const vm = wrapper.vm as any;
      mockSearchForEntities.mockResolvedValue({ searchResults: [{ id: "a" }], numberOfPages: 3, page: 1 });
      await vm.loadVorgaenge();
      await wrapper.vm.$nextTick();
      expect(vm.hasWeitereSeiten).toBe(true);
    });

    test("blendet 'Mehr laden' auf der letzten Seite aus", async () => {
      const vm = wrapper.vm as any;
      mockSearchForEntities.mockResolvedValue({ searchResults: [{ id: "a" }], numberOfPages: 1, page: 1 });
      await vm.loadVorgaenge();
      await wrapper.vm.$nextTick();
      expect(vm.hasWeitereSeiten).toBe(false);
    });

    test("fordert keine Seite jenseits von numberOfPages an", async () => {
      const vm = wrapper.vm as any;
      mockSearchForEntities.mockResolvedValue({ searchResults: [{ id: "a" }], numberOfPages: 1, page: 1 });
      await vm.loadVorgaenge();

      mockSearchForEntities.mockClear();
      vm.loadAndAppendNextPage();
      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(mockSearchForEntities).not.toHaveBeenCalled();
    });
  });

  describe("Voreinstellungen aus dem Profil", () => {
    test("werden beim Mounten übernommen", async () => {
      // Frischer Store, da die Einstellungen nur einmal je Session geladen werden.
      setActivePinia(createPinia());
      mockGetStartseitenEinstellung.mockResolvedValue({
        schnellfilter: "ZUR_KENNTNIS",
        sortBy: "FRIST_BEARBEITUNG",
        sortOrder: "ASC",
      });
      const eigenerWrapper = mountComponent();
      await flushPromises();
      const vm = eigenerWrapper.vm as any;
      expect(vm.schnellfilter).toBe("ZUR_KENNTNIS");
      expect(vm.sortierung).toBe("FRIST_BEARBEITUNG");
    });

    test("laden beim Mounten nur einmal, auch wenn sie von den Standardwerten abweichen", async () => {
      setActivePinia(createPinia());
      mockSearchForEntities.mockClear();
      mockGetStartseitenEinstellung.mockResolvedValue({
        schnellfilter: "ZUR_KENNTNIS",
        sortBy: "FRIST_BEARBEITUNG",
        sortOrder: "ASC",
      });
      mountComponent();
      await flushPromises();
      expect(mockSearchForEntities).toHaveBeenCalledTimes(1);
      expect(mockSearchForEntities.mock.calls[0][0].sortBy).toBe("FRIST_BEARBEITUNG");
    });

    test("werden nach dem Speichern im Profil sofort übernommen", async () => {
      const vm = wrapper.vm as any;
      expect(vm.schnellfilter).toBe("ALLE");

      useStartseitenEinstellungStore().setEinstellung("ABGESCHLOSSEN", "LAST_MODIFIED_DATE_TIME");
      await flushPromises();

      expect(vm.schnellfilter).toBe("ABGESCHLOSSEN");
      expect(vm.sortierung).toBe("LAST_MODIFIED_DATE_TIME");
    });

    test("fallen bei einem Fehler auf die Standardwerte zurück", () => {
      const vm = wrapper.vm as any;
      expect(vm.schnellfilter).toBe("ALLE");
      expect(vm.sortierung).toBe("CREATED_DATE_TIME");
    });
  });

  describe("Startseite der Sachbearbeitung", () => {
    let sachbearbeitung: VueWrapper;

    beforeEach(async () => {
      setActivePinia(createPinia());
      sachbearbeitung = mountComponent(STARTSEITE_SACHBEARBEITUNG);
      await flushPromises();
    });

    test("bietet die Schnellfilter der Sachbearbeitung an", () => {
      const select = sachbearbeitung.findComponent("#meine_vorgaenge_schnellfilter") as any;
      expect((select.props("items") as Array<{ value: string }>).map((option) => option.value)).toEqual([
        "ALLE",
        "ANGELEGT",
        "UEBERMITTELT_ZUR_BEARBEITUNG",
        "START_BEARBEITUNG",
        "EINPFLEGEN_BEDARFSMELDUNG",
        "EINPLANUNG_BEDARFE",
        "ERLEDIGT",
        "VORHABEN",
      ]);
    });

    test("durchsucht bei 'Alle' alle Objekte und schränkt auf die eigenen Vorgänge ein", () => {
      const query = (sachbearbeitung.vm as any).createSearchQuery(1);
      expect(query.filterNurEigeneVorgaenge).toBe(true);
      expect(query.filterNurEigeneAbfragen).toBeUndefined();
      expect(query.filterStatusAbfrage).toBeUndefined();
      expect(query.selectBauleitplanverfahren).toBe(true);
      expect(query.selectBauvorhaben).toBe(true);
      expect(query.selectKinderkrippe).toBe(true);
    });

    test("bietet den Filter nach Stadtbezirken an und übernimmt die Auswahl in die Suche", async () => {
      const vm = sachbearbeitung.vm as any;
      expect(sachbearbeitung.find("#meine_vorgaenge_stadtbezirke").exists()).toBe(true);
      expect(vm.createSearchQuery(1).filterStadtbezirkNummer).toBeUndefined();

      mockSearchForEntities.mockClear();
      vm.stadtbezirke = ["01", "25"];
      await flushPromises();
      expect(mockSearchForEntities).toHaveBeenCalledTimes(1);
      expect(mockSearchForEntities.mock.calls[0][0].filterStadtbezirkNummer).toEqual(["01", "25"]);
    });

    test("bietet als Neuanlage ausschließlich Vorhaben an", () => {
      expect((sachbearbeitung.vm as any).$.setupState.neuanlageOptionen.map((option: any) => option.route)).toEqual([
        "/bauvorhaben",
      ]);
    });

    test("fällt bei einer für die Rolle unbekannten Voreinstellung auf 'Alle' zurück", async () => {
      const vm = sachbearbeitung.vm as any;
      vm.schnellfilter = "ANGELEGT";
      await flushPromises();
      expect(mockSearchForEntities.mock.lastCall?.[0].filterStatusAbfrage).toEqual([StatusAbfrage.Angelegt]);

      mockSearchForEntities.mockClear();
      useStartseitenEinstellungStore().setEinstellung("ENTWUERFE", "LAST_MODIFIED_DATE_TIME");
      await flushPromises();

      expect(vm.schnellfilter).toBe("ALLE");
      expect(vm.sortierung).toBe("LAST_MODIFIED_DATE_TIME");
      const query = mockSearchForEntities.mock.lastCall?.[0];
      expect(query.filterStatusAbfrage ?? []).not.toContain(StatusAbfrage.Angelegt);
      expect(query.sortBy).toBe("LAST_MODIFIED_DATE_TIME");
    });
  });

  describe("Startseite der Abfrageerstellung", () => {
    test("bietet keinen Filter nach Stadtbezirken an", () => {
      expect(wrapper.find("#meine_vorgaenge_stadtbezirke").exists()).toBe(false);
      expect((wrapper.vm as any).createSearchQuery(1).filterStadtbezirkNummer).toBeUndefined();
    });

    test("zeigt den Button 'Neu' an", () => {
      expect(wrapper.findComponent({ name: "VMenu" }).exists()).toBe(true);
    });

    test("bietet als Neuanlage die drei Abfragearten an", () => {
      expect((wrapper.vm as any).$.setupState.neuanlageOptionen.map((option: any) => option.route)).toEqual([
        "/abfrage?art=BAULEITPLANVERFAHREN",
        "/abfrage?art=BAUGENEHMIGUNGSVERFAHREN",
        "/abfrage?art=WEITERES_VERFAHREN",
      ]);
    });
  });

  describe("Überschrift", () => {
    test("zeigt bei personenbezogenen Vorgängen 'Meine Vorgänge' an", () => {
      expect(wrapper.find("h2").text()).toBe("Meine Vorgänge");
      expect(wrapper.findComponent({ name: "VSelect" }).props("label")).toBe("Meine Vorgänge");
    });

    test("zeigt bei den Nutzern 'Vorgänge' an", async () => {
      const anwender = mountComponent(STARTSEITE_ANWENDER);
      await anwender.vm.$nextTick();
      expect(anwender.find("h2").text()).toBe("Vorgänge");
      expect(anwender.findComponent({ name: "VSelect" }).props("label")).toBe("Vorgänge");
    });
  });

  describe("Startseite der Nutzer", () => {
    test("zeigt ohne Neuanlage keinen Button 'Neu' an", async () => {
      const anwender = mountComponent(STARTSEITE_ANWENDER);
      await anwender.vm.$nextTick();
      expect(anwender.findComponent({ name: "VMenu" }).exists()).toBe(false);
    });
  });
});
