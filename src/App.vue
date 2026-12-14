<template>
  <v-app>
    <v-app-bar
      color="primary"
      elevation="8"
      height="50"
      class="px-4"
    >
      <v-row align="center">
        <v-col
          :cols="showGlobaleSuche ? 3 : 9"
          class="d-flex align-center justify-start"
        >
          <router-link to="/">
            <v-img
              id="app_logo"
              :src="logo"
              width="32px"
              class="mr-1"
            />
          </router-link>
          <router-link
            to="/"
            style="text-decoration: none"
          >
            <v-toolbar-title class="text-h4 text-white font-weight-bold">ISI</v-toolbar-title>
          </router-link>
          <span
            v-if="showBegruessung"
            id="app_begruessung"
            class="text-h6 text-white ml-4 text-truncate"
          >
            Hallo {{ userinfo.givenname }}!
          </span>
        </v-col>
        <v-col
          v-if="showGlobaleSuche"
          cols="6"
          class="d-flex align-center justify-center"
        >
          <search-input-field />
        </v-col>
        <v-col
          cols="3"
          class="d-flex align-center justify-end"
        >
          <v-menu
            id="globale_reports"
            location="bottom"
            transition="slide-y-transition"
          >
            <template #activator="{ props: menu }">
              <v-tooltip
                location="bottom"
                open-delay="500"
              >
                <template v-slot:activator="{ props: tooltip }">
                  <v-btn
                    icon="mdi-finance"
                    v-bind="mergeProps(menu, tooltip)"
                  />
                </template>
                <span> Zu den Reporten </span>
              </v-tooltip>
            </template>
            <v-list class="text-center">
              <v-list-item v-if="isRoleAdminOrSachbearbeitung">
                <v-list-item-title>
                  <a
                    target="_blank"
                    :href="urlBauratendatei"
                  >
                    Bauratendatei<span class="mdi mdi-launch" />
                  </a>
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="isRoleAdminOrSachbearbeitung || isRoleAdminOrBedarfsmeldungLesend">
                <v-list-item-title>
                  <a
                    target="_blank"
                    :href="urlKitaplanungsbereichKrippe"
                  >
                    Kitaplanungsbereichsblatt Krippe<span class="mdi mdi-launch" />
                  </a>
                </v-list-item-title>
              </v-list-item>
              <v-list-item v-if="isRoleAdminOrSachbearbeitung || isRoleAdminOrBedarfsmeldungLesend">
                <v-list-item-title>
                  <a
                    target="_blank"
                    :href="urlKitaplanungsbereichKiga"
                  >
                    Kitaplanungsbereichsblatt Kiga<span class="mdi mdi-launch" />
                  </a>
                </v-list-item-title>
              </v-list-item>
              <v-list-item>
                <v-list-item-title>
                  <a
                    target="_blank"
                    :href="urlAndereReports"
                  >
                    Andere Reports<span class="mdi mdi-launch" />
                  </a>
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
          <v-menu
            id="app_help_menu"
            location="bottom"
            transition="slide-y-transition"
          >
            <template #activator="{ props: menu }">
              <v-tooltip
                location="bottom"
                open-delay="500"
              >
                <template v-slot:activator="{ props: tooltip }">
                  <v-btn
                    icon="mdi-help-circle"
                    v-bind="mergeProps(menu, tooltip)"
                  />
                </template>
                <span> Anwendungsinformationen </span>
              </v-tooltip>
            </template>
            <v-list class="text-center">
              <v-list-item @click="showVersionInfo = true">
                <template #default>
                  <div class="d-flex align-center w-100">
                    <v-list-item-title>Versionsinformationen</v-list-item-title>
                    <v-icon>mdi-chevron-right</v-icon>
                  </div>
                </template>
              </v-list-item>

              <v-list-item>
                <v-list-item-title>
                  <a
                    target="_blank"
                    :href="datenschutzhinweisUrl"
                  >
                    Datenschutzhinweis<span class="mdi mdi-launch" />
                  </a>
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
          <v-menu
            id="app_nutzerinformationen_menu"
            v-model="menu"
            :close-on-content-click="false"
            location="bottom"
            transition="slide-y-transition"
          >
            <template #activator="{ props: menu }">
              <v-tooltip
                location="bottom"
                open-delay="500"
              >
                <template v-slot:activator="{ props: tooltip }">
                  <v-btn
                    icon="mdi-account-circle"
                    v-bind="mergeProps(menu, tooltip)"
                  />
                </template>
                <span> Nutzerinformationen </span>
              </v-tooltip>
            </template>

            <v-card class="userinfo-card">
              <span id="app_nutzerinformationen_vorname_nachname">
                {{ userinfo.givenname + " " + userinfo.surname }}
              </span>
              <v-divider />
              <span
                id="app_nutzerinformationen_abteilung"
                class="userinfo-subtitles"
              >
                <v-icon>mdi-office-building</v-icon>{{ userinfo.department }}
              </span>
              <br />
              <span
                id="app_nutzerinformationen_user_rollen"
                class="userinfo-subtitles"
              >
                <v-icon>mdi-account-badge</v-icon>{{ userRoles }}
              </span>
              <startseiten-einstellungen
                :schnellfilter-optionen="startseitenKonfiguration?.schnellfilterOptionen"
                @gespeichert="menu = false"
              />
            </v-card>
          </v-menu>
        </v-col>
      </v-row>
    </v-app-bar>
    <version-info v-model="showVersionInfo" />
    <v-fade-transition mode="out-in">
      <router-view />
    </v-fade-transition>
  </v-app>
</template>

<script setup lang="ts">
import { computed, mergeProps, onBeforeMount, onMounted, ref } from "vue";
import VersionInfo from "@/components/common/VersionInfo.vue";
import { Userinfo } from "./types/common/Userinfo";
import _ from "lodash";
import SearchInputField from "@/components/search/SearchInputField.vue";
import StartseitenEinstellungen from "@/components/startseite/StartseitenEinstellungen.vue";
import { useStartseitenKonfiguration } from "@/composables/startseite/useStartseitenKonfiguration";
import { useLookupStore } from "@/stores/LookupStore";
import { useStammdatenStore } from "@/stores/StammdatenStore";
import { useUserinfoStore } from "@/stores/Userinfostore";
import { useMetabaseReportingStore } from "@/stores/MetabaseReportingStore";
import { useUserInfoApi } from "./composables/requests/UserInfoApi";
import { useSecurity } from "./composables/security/Security";
import { useStandardFilter } from "@/composables/requests/filter/useStandardFilter";

const lookupStore = useLookupStore();
const stammdatenStore = useStammdatenStore();
const userInfoStore = useUserinfoStore();
const { getUserinfo } = useUserInfoApi();
const metabaseReportingStore = useMetabaseReportingStore();
const { isRoleAdminOrSachbearbeitung, isRoleAdminOrBedarfsmeldungLesend } = useSecurity();
const { applyStandardFilter } = useStandardFilter();
const datenschutzhinweisUrl: string = import.meta.env.VITE_DATENSCHUTZHINWEIS_URL;
const logo = new URL("./assets/isi-logo.svg", import.meta.url).href;
const showVersionInfo = ref(false);
const menu = ref(false);

const urlBauratendatei = computed(() => {
  return !_.isNil(metabaseReportingStore.metabaseReportingInformation)
    ? `${metabaseReportingStore.metabaseReportingInformation.url}/${metabaseReportingStore.metabaseReportingInformation.reportBauratendatei}`
    : "";
});

const urlKitaplanungsbereichKrippe = computed(() => {
  return !_.isNil(metabaseReportingStore.metabaseReportingInformation)
    ? `${metabaseReportingStore.metabaseReportingInformation.url}/${metabaseReportingStore.metabaseReportingInformation.reportKitaplanungsbereichKrippe}`
    : "";
});

const urlKitaplanungsbereichKiga = computed(() => {
  return !_.isNil(metabaseReportingStore.metabaseReportingInformation)
    ? `${metabaseReportingStore.metabaseReportingInformation.url}/${metabaseReportingStore.metabaseReportingInformation.reportKitaplanungsbereichKiga}`
    : "";
});

const urlAndereReports = computed(() => {
  return !_.isNil(metabaseReportingStore.metabaseReportingInformation)
    ? `${metabaseReportingStore.metabaseReportingInformation.url}/${metabaseReportingStore.metabaseReportingInformation.reportAndere}`
    : "";
});

// Schreibt alle Nutzerollen in einen String für die Darstellung
const userRoles = computed(() => _.join(userinfo.value.roles, ", "));

// Rollen mit personalisierter Startseite, siehe StartseitenKonfiguration.
const startseitenKonfiguration = useStartseitenKonfiguration();

// Nutzer mit personalisierter Startseite werden in der Titelleiste persönlich begrüßt.
const showBegruessung = computed(
  () => !_.isNil(startseitenKonfiguration.value) && !_.isEmpty(userinfo.value.givenname),
);

/**
 * Bei personalisierter Startseite entfällt die Suchleiste in der Titelleiste, da der Startseitenbereich
 * "Übersicht" eine eigene Suchleiste besitzt. Alle übrigen Rollen behalten die globale Suche.
 */
const showGlobaleSuche = computed(() => _.isNil(startseitenKonfiguration.value));

const userinfo = computed({
  get() {
    return userInfoStore.userinfo ?? new Userinfo();
  },
  set(value) {
    userInfoStore.setUserinfo(value);
  },
});

onBeforeMount(() => {
  lookupStore.inititalize();
  stammdatenStore.initializeFileStamm();
  stammdatenStore.initializeFoerdermixStamm();
  metabaseReportingStore.initialize();
});

onMounted(async () => {
  // Der Standard-Filter wird nur beim Laden der Anwendung übernommen, nicht bei jedem Betreten der Startseite.
  applyStandardFilter();
  userinfo.value = await getUserinfo();
});
</script>

<style>
.main {
  background-color: white;
}

.v-toolbar__extension {
  padding: 0px;
}

.userinfo-subtitles {
  font-size: 14px;
  color: grey;
}

.userinfo-card {
  padding: 10px;
  overflow: hidden;
}

.router-link-active {
  background-color: none;
  cursor: pointer;
}

/*
 * Felder mit variant="underlined" reservieren oberhalb des Labels einen Streifen für das hochgerutschte Label.
 * Ohne Inhalt ist dieser Streifen leer, gehört aber zur klickbaren Feldfläche, sodass ein Klick in den
 * scheinbar freien Bereich über dem Label das Feld fokussiert. Der Streifen wird daher abgedeckt.
 */
.v-input__control:has(> .v-field--variant-underlined:not(.v-field--no-label, .v-field--single-line)) {
  position: relative;
}

.v-input__control:has(> .v-field--variant-underlined:not(.v-field--no-label, .v-field--single-line))::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: var(--v-input-padding-top);
  z-index: 2;
}

/* Validierungs- und Hinweistexte unter dem Feld (z. B. "Pflichtfeld") sind nicht markierbar. */
.v-input__details {
  user-select: none;
}
</style>
