<template>
  <v-form ref="form">
    <default-layout>
      <template #content>
        <infrastruktureinrichtung-typ-component
          id="infrastruktureinrichtung_infrastruktureinrichtungtyp_component"
          ref="infrastruktureinrichtungTypComponent"
          v-model="infrastruktureinrichtung.infrastruktureinrichtungTyp"
          :lfd-nr="lfdNr"
          :mode="mode"
          :is-editable="isEditable"
        />
        <infrastruktureinrichtung-component
          v-if="isInfrastruktureinrichtungComponentVisible"
          id="infrastruktureinrichtung_infrastruktureinrichtung_component"
          ref="infrastruktureinrichtungComponent"
          v-model="infrastruktureinrichtung"
          :is-editable="isEditable"
        />
        <kinderkrippe-component
          v-if="isKinderkrippe"
          id="infrastruktureinrichtung_kinderkrippe_component"
          ref="kinderkrippeComponent"
          v-model="infrastruktureinrichtung"
          :is-editable="isEditable"
        />
        <kindergarten-component
          v-if="isKindergarten"
          id="infrastruktureinrichtung_kindergarten_component"
          ref="kindergartenComponent"
          v-model="infrastruktureinrichtung"
          :is-editable="isEditable"
        />
        <haus-fuer-kinder-component
          v-if="isHausFuerKinder"
          id="infrastruktureinrichtung_hausFuerKinder_component"
          ref="hausFuerKinderComponent"
          v-model="infrastruktureinrichtung"
          :is-editable="isEditable"
          :is-einrichtungstraeger-required="isEinrichtungstraegerRequired"
        />
        <hort-component
          v-if="isHort"
          id="infrastruktureinrichtung_hort_component"
          ref="hortComponent"
          v-model="infrastruktureinrichtung"
          :is-editable="isEditable"
        />
        <tagesheim-component
          v-if="isTagesheim"
          id="infrastruktureinrichtung_tagesheim_component"
          ref="tagesheimComponent"
          v-model="infrastruktureinrichtung"
          :is-editable="isEditable"
        />
        <gs-nachmittag-betreuung-component
          v-if="isGsNachmittagBetreuung"
          id="infrastruktureinrichtung_gsNachmittagBetreuung_component"
          ref="gsNachmittagBetreuungComponent"
          v-model="infrastruktureinrichtung"
          :is-editable="isEditable"
          :is-einrichtungstraeger-required="isEinrichtungstraegerRequired"
        />
        <grundschule-component
          v-if="isGrundschule"
          id="infrastruktureinrichtung_grundschule_component"
          ref="grundschuleComponent"
          v-model="infrastruktureinrichtung"
          :is-editable="isEditable"
          :is-einrichtungstraeger-required="isEinrichtungstraegerRequired"
        />
        <mittelschule-component
          v-if="isMittelschule"
          id="infrastruktureinrichtung_mittelschule_component"
          ref="mittelschuleComponent"
          v-model="infrastruktureinrichtung"
          :is-editable="isEditable"
          :is-einrichtungstraeger-required="isEinrichtungstraegerRequired"
        />
        <nachbarschaftstreff-component
          v-if="isNachbarschaftstreff"
          id="infrastruktureinrichtung_nachbarschaftstreff_component"
          ref="nachbarschaftstreffComponent"
          v-model="infrastruktureinrichtung"
          :is-editable="isEditable"
        />
        <kommentare
          v-if="componentSecurity.areKommentareVisible(Context.INFRASTRUKTUREINRICHTUNG) && !isNew"
          id="infrastruktureinrichtung_kommentare"
          :context="Context.INFRASTRUKTUREINRICHTUNG"
          :is-editable="isKommentarEditable"
          :infrastruktureinrichtung-typ="infrastruktureinrichtung.infrastruktureinrichtungTyp"
        />
        <yes-no-dialog
          id="infrastruktureinrichtung_yes_no_dialog_löschen"
          v-model="deleteDialogOpen"
          icon="mdi-delete-forever"
          dialogtitle="Hinweis"
          dialogtext="Hiermit wird die Infrastruktureinrichtung unwiderruflich gelöscht."
          no-text="Abbrechen"
          yes-text="Löschen"
          @no="yesNoDialogNo"
          @yes="yesNoDialogYes"
        />
        <yes-no-dialog
          id="infrastruktureinrichtung_yes_no_dialog_save_leave"
          v-model="saveLeaveDialog"
          :dialogtitle="saveLeaveDialogTitle"
          :dialogtext="saveLeaveDialogText"
          :no-text="saveLeaveNoText"
          :yes-text="saveLeaveYesText"
          @yes="leave()"
          @no="cancel()"
        />
      </template>
      <template #heading>
        <v-container>
          <v-row>
            <v-col
              cols="12"
              sm="11"
            >
              <span
                id="infrastruktureinrichtung_displayName"
                class="text-h6 font-weight-bold"
              >
                {{ infrastruktureinrichtungDisplayName }}
              </span>
            </v-col>
            <v-col
              cols="12"
              sm="1"
            >
              <bearbeitungshistorie v-model="infrastruktureinrichtung.bearbeitungshistorie" />
            </v-col>
          </v-row>
        </v-container>
      </template>
      <template #action>
        <v-btn
          v-if="!isNew"
          id="infrastruktureinrichtung_löschen_button"
          class="my-4 px-1"
          color="primary"
          elevation="1"
          style="width: 200px"
          :disabled="!isEditable"
          @click="openDeleteDialog()"
        >
          Löschen
        </v-btn>
        <v-spacer />
        <v-btn
          id="infrastruktureinrichtung_speichern_button"
          class="mt-2 px-1"
          color="secondary"
          elevation="1"
          :disabled="!isFormDirty || !isEditable || commonStore.disableSaveButton"
          style="width: 200px"
          @click="saveInfrastruktureinrichtung()"
        >
          {{ isNew ? "Speichern" : "Aktualisieren" }}
        </v-btn>
        <v-btn
          id="infrastruktureinrichtung_abbrechen_button"
          color="primary"
          elevation="1"
          class="mt-2 px-1"
          style="width: 200px"
          @click="returnToUebersicht()"
        >
          Abbrechen
        </v-btn>
      </template>
    </default-layout>
  </v-form>
</template>

<script setup lang="ts">
import { computed, onBeforeMount, ref, watch } from "vue";
import type { VForm } from "vuetify/components";
import {
  type KindergartenDto,
  type KinderkrippeDto,
  type MittelschuleDto,
  type GrundschuleDto,
  type GsNachmittagBetreuungDto,
  type HausFuerKinderDto,
  type HortDto,
  type TagesheimDto,
  type InfrastruktureinrichtungDto,
  type NachbarschaftstreffDto,
  InfrastruktureinrichtungDtoStatusEnum,
  InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum,
  InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum,
} from "@/api/api-client/isi-backend";
import InfrastruktureinrichtungModel from "@/types/model/infrastruktureinrichtung/InfrastruktureinrichtungModel";
import Kommentare from "@/components/common/kommentar/Kommentare.vue";
import YesNoDialog from "@/components/common/YesNoDialog.vue";
import DefaultLayout from "@/components/DefaultLayout.vue";
import GrundschuleComponent from "@/components/infrastruktureinrichtung/GrundschuleComponent.vue";
import GsNachmittagBetreuungComponent from "@/components/infrastruktureinrichtung/GsNachmittagBetreuungComponent.vue";
import HausFuerKinderComponent from "@/components/infrastruktureinrichtung/HausFuerKinderComponent.vue";
import HortComponent from "@/components/infrastruktureinrichtung/HortComponent.vue";
import TagesheimComponent from "@/components/infrastruktureinrichtung/TagesheimComponent.vue";
import InfrastruktureinrichtungComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungComponent.vue";
import InfrastruktureinrichtungTypComponent from "@/components/infrastruktureinrichtung/InfrastruktureinrichtungTypComponent.vue";
import KindergartenComponent from "@/components/infrastruktureinrichtung/KindergartenComponent.vue";
import KinderkrippeComponent from "@/components/infrastruktureinrichtung/KinderkrippeComponent.vue";
import MittelschuleComponent from "@/components/infrastruktureinrichtung/MittelschuleComponent.vue";
import NachbarschaftstreffComponent from "@/components/infrastruktureinrichtung/NachbarschaftstreffComponent.vue";
import DisplayMode from "@/types/common/DisplayMode";
import GrundschuleModel from "@/types/model/infrastruktureinrichtung/GrundschuleModel";
import GsNachmittagBetreuungModel from "@/types/model/infrastruktureinrichtung/GsNachmittagBetreuungModel";
import HausFuerKinderModel from "@/types/model/infrastruktureinrichtung/HausFuerKinderModel";
import HortModel from "@/types/model/infrastruktureinrichtung/HortModel";
import TagesheimModel from "@/types/model/infrastruktureinrichtung/TagesheimModel";
import KindergartenModel from "@/types/model/infrastruktureinrichtung/KindergartenModel";
import KinderkrippeModel from "@/types/model/infrastruktureinrichtung/KinderkrippeModel";
import MittelschuleModel from "@/types/model/infrastruktureinrichtung/MittelschuleModel";
import NachbarschaftstreffModel from "@/types/model/infrastruktureinrichtung/NachbarschaftstreffModel";
import { Context } from "@/utils/Context";
import {
  createGrundschuleDto,
  createGsNachmittagBetreuungDto,
  createHausFuerKinderDto,
  createHortDto,
  createTagesheimDto,
  createInfrastruktureinrichtungDto,
  createKindergartenDto,
  createKinderkrippeDto,
  createMittelschuleDto,
  createNachbarschaftstreffDto,
} from "@/utils/Factories";
import _ from "lodash";
import Bearbeitungshistorie from "@/components/common/Bearbeitungshistorie.vue";
import { useSearchStore } from "@/stores/SearchStore";
import { useRoute, useRouter } from "vue-router";
import { useSecurity } from "@/composables/security/Security";
import { useSaveLeave } from "@/composables/SaveLeave";
import { TAB_TITLE_INFRASTRUKTUREINRICHTUNG, useTabTitle } from "@/composables/TabTitle";
import { useToast, TYPE } from "vue-toastification";
import { useInfrastruktureinrichtungApi } from "@/composables/requests/InfrastruktureinrichtungApi";
import {
  findFaultInKinderkrippeForSave,
  findFaultInKindergartenForSave,
  findFaultInHausFuerKinderForSave,
  findFaultInHortForSave,
  findFaultInTagesheimForSave,
  findFaultInGsNachmittagBetreuungForSave,
  findFaultInGrundschuleForSave,
  findFaultInMittelschuleForSave,
  findFaultInNachbarschaftstreffForSave,
} from "@/utils/Validators";
import { useComponentSecurity } from "@/composables/security/ComponentSecurity";
import { useCommonStore } from "@/stores/CommonStore";
import { isInfrastruktureinrichtungEditable } from "@/utils/InfrastruktureinrichtungUtil";

const {
  isFormDirty,
  saveLeaveDialog,
  saveLeaveDialogText,
  saveLeaveDialogTitle,
  saveLeaveNoText,
  saveLeaveYesText,
  leave,
  cancel,
} = useSaveLeave();
const searchStore = useSearchStore();
const commonStore = useCommonStore();
const componentSecurity = useComponentSecurity();
const {
  isRoleAdmin,
  isRoleAdminOrSachbearbeitung,
  isRoleAdminOrInfrastruktureinrichtungSchreibend,
  isRoleAdminOrBedarfsmeldungSozialplanung,
} = useSecurity();
const {
  getInfrastruktureinrichtungById,
  createInfrastruktureinrichtung,
  createInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche,
  createInfrastruktureinrichtungBedarfsmeldungSozialplanung,
  updateInfrastruktureinrichtung,
  updateInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche,
  updateInfrastruktureinrichtungBedarfsmeldungSozialplanung,
  deleteInfrastruktureinrichtungById,
  deleteInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheById,
  deleteInfrastruktureinrichtungBedarfsmeldungSozialplanungById,
} = useInfrastruktureinrichtungApi();
const toast = useToast();
const router = useRouter();
const infrastruktureinrichtungId = useRoute().params.id as string;
const form = ref<VForm | null>(null);
const deleteDialogOpen = ref(false);
const isNew = ref(true);
const mode = ref(DisplayMode.UNDEFINED);
const infrastruktureinrichtung = ref(new InfrastruktureinrichtungModel(createInfrastruktureinrichtungDto()));
useTabTitle(
  infrastruktureinrichtung,
  (infrastruktureinrichtung) => infrastruktureinrichtung.nameEinrichtung,
  isNew,
  TAB_TITLE_INFRASTRUKTUREINRICHTUNG,
);

// Die Sachbearbeitung darf Infrastruktureinrichtungen nur lesen.
const isEditable = computed(() =>
  isInfrastruktureinrichtungEditable(
    {
      isAdmin: isRoleAdmin.value,
      isInfrastruktureinrichtungSchreibend: isRoleAdminOrInfrastruktureinrichtungSchreibend.value,
      isBedarfsmeldungSozialplanung: isRoleAdminOrBedarfsmeldungSozialplanung.value,
    },
    isNew.value,
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp,
  ),
);

// Kommentare sind ein eigenes Recht. Die Sachbearbeitung kommentiert weiterhin wie bisher alle Einrichtungen außer
// Nachbarschaftstreffs.
const isKommentarEditable = computed(
  () =>
    isEditable.value ||
    (isRoleAdminOrSachbearbeitung.value &&
      infrastruktureinrichtung.value.infrastruktureinrichtungTyp !==
        InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Nachbarschaftstreff),
);

const lfdNr = computed(() => {
  if (!_.isNil(infrastruktureinrichtung.value) && !_.isNil(infrastruktureinrichtung.value.lfdNr)) {
    return infrastruktureinrichtung.value.lfdNr.toString();
  }
  return "";
});

const infrastruktureinrichtungDisplayName = computed(() => {
  if (!_.isNil(infrastruktureinrichtung.value) && !isNew.value) {
    return infrastruktureinrichtung.value.nameEinrichtung;
  }
  return "";
});

const isEinrichtungstraegerRequired = computed(() => {
  return infrastruktureinrichtung.value.status === InfrastruktureinrichtungDtoStatusEnum.Bestand;
});

const isInfrastruktureinrichtungComponentVisible = computed(() => {
  return (
    infrastruktureinrichtung.value?.infrastruktureinrichtungTyp !==
      InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Unspecified &&
    infrastruktureinrichtung.value?.infrastruktureinrichtungTyp !==
      InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Nachbarschaftstreff
  );
});

const isKinderkrippe = computed(() => {
  return (
    infrastruktureinrichtung.value?.infrastruktureinrichtungTyp ===
    InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Kinderkrippe
  );
});

const isKindergarten = computed(() => {
  return (
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
    InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Kindergarten
  );
});

const isHausFuerKinder = computed(() => {
  return (
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
    InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.HausFuerKinder
  );
});

const isHort = computed(() => {
  return (
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
    InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Hort
  );
});

const isTagesheim = computed(() => {
  return (
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
    InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Tagesheim
  );
});

const isGsNachmittagBetreuung = computed(() => {
  return (
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
    InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.GsNachmittagBetreuung
  );
});

const isGrundschule = computed(() => {
  return (
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
    InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Grundschule
  );
});

const isMittelschule = computed(() => {
  return (
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
    InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Mittelschule
  );
});

const isNachbarschaftstreff = computed(() => {
  return (
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp ===
    InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Nachbarschaftstreff
  );
});

onBeforeMount(async () => {
  isNew.value = infrastruktureinrichtungId === undefined;
  mode.value = isNew.value ? DisplayMode.NEU : DisplayMode.AENDERUNG;

  if (!isNew.value) {
    infrastruktureinrichtung.value = await getInfrastruktureinrichtungById(infrastruktureinrichtungId);
  }
});

watch(
  infrastruktureinrichtung,
  () => {
    searchStore.setSelectedInfrastruktureinrichtung(infrastruktureinrichtung.value);
  },
  { deep: true },
);

watch(
  () => infrastruktureinrichtung.value.infrastruktureinrichtungTyp,
  () => {
    if (isNew.value) {
      setNewInfrastruktureinrichtung();
    }
  },
);

function setNewInfrastruktureinrichtung(): void {
  infrastruktureinrichtung.value = getModelOfNewDtoForInfrastruktureinrichtungTyp(
    infrastruktureinrichtung.value.infrastruktureinrichtungTyp,
  );
}

function openDeleteDialog(): void {
  deleteDialogOpen.value = true;
}

function yesNoDialogNo(): void {
  deleteDialogOpen.value = false;
}

async function yesNoDialogYes(): Promise<void> {
  await deleteInfrastruktureinrichtung();
  yesNoDialogNo();
}

function validateInfrastruktureinrichtung(infrastruktureinrichtung: InfrastruktureinrichtungDto): string | null {
  switch (infrastruktureinrichtung?.infrastruktureinrichtungTyp) {
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Kinderkrippe:
      return findFaultInKinderkrippeForSave(infrastruktureinrichtung as KinderkrippeDto);
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Kindergarten:
      return findFaultInKindergartenForSave(infrastruktureinrichtung as KindergartenDto);
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.HausFuerKinder:
      return findFaultInHausFuerKinderForSave(infrastruktureinrichtung as HausFuerKinderDto);
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Hort:
      return findFaultInHortForSave(infrastruktureinrichtung as HortDto);
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Tagesheim:
      return findFaultInTagesheimForSave(infrastruktureinrichtung as TagesheimDto);
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.GsNachmittagBetreuung:
      return findFaultInGsNachmittagBetreuungForSave(infrastruktureinrichtung as GsNachmittagBetreuungDto);
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Grundschule:
      return findFaultInGrundschuleForSave(infrastruktureinrichtung as GrundschuleDto);
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Mittelschule:
      return findFaultInMittelschuleForSave(infrastruktureinrichtung as MittelschuleDto);
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Nachbarschaftstreff:
      return findFaultInNachbarschaftstreffForSave(infrastruktureinrichtung as NachbarschaftstreffDto);
    default:
      return null;
  }
}

function getModelOfNewDtoForInfrastruktureinrichtungTyp(
  infrastruktureinrichtungTyp: InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum | undefined,
):
  | KinderkrippeModel
  | KindergartenModel
  | HausFuerKinderModel
  | HortModel
  | TagesheimModel
  | GsNachmittagBetreuungModel
  | GrundschuleModel
  | MittelschuleModel
  | NachbarschaftstreffModel
  | InfrastruktureinrichtungModel {
  switch (infrastruktureinrichtungTyp) {
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Kinderkrippe:
      return new KinderkrippeModel(createKinderkrippeDto());
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Kindergarten:
      return new KindergartenModel(createKindergartenDto());
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.HausFuerKinder:
      return new HausFuerKinderModel(createHausFuerKinderDto());
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Hort:
      return new HortModel(createHortDto());
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Tagesheim:
      return new TagesheimModel(createTagesheimDto());
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.GsNachmittagBetreuung:
      return new GsNachmittagBetreuungModel(createGsNachmittagBetreuungDto());
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Grundschule:
      return new GrundschuleModel(createGrundschuleDto());
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Mittelschule:
      return new MittelschuleModel(createMittelschuleDto());
    case InfrastruktureinrichtungSearchResultDtoInfrastruktureinrichtungTypEnum.Nachbarschaftstreff:
      return new NachbarschaftstreffModel(createNachbarschaftstreffDto());
    default:
      return new InfrastruktureinrichtungModel(createInfrastruktureinrichtungDto());
  }
}

async function saveInfrastruktureinrichtung(): Promise<void> {
  if ((await form.value?.validate())?.valid) {
    const validationMessage: string | null = validateInfrastruktureinrichtung(infrastruktureinrichtung.value);
    if (_.isNil(validationMessage)) {
      if (!_.isNil(infrastruktureinrichtung)) {
        commonStore.disableButton();
        if (isNew.value) {
          let savedInfrastruktureinrichtung = undefined;
          switch (infrastruktureinrichtung.value.infrastruktureinrichtungTyp) {
            case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Kinderkrippe:
            case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Kindergarten:
            case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.HausFuerKinder:
            case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Hort:
            case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Tagesheim:
              savedInfrastruktureinrichtung = await createInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche(
                infrastruktureinrichtung.value,
              );
              break;
            case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Nachbarschaftstreff:
              savedInfrastruktureinrichtung = await createInfrastruktureinrichtungBedarfsmeldungSozialplanung(
                infrastruktureinrichtung.value,
              );
              break;
            default:
              savedInfrastruktureinrichtung = await createInfrastruktureinrichtung(infrastruktureinrichtung.value);
              break;
          }
          handleSuccess(savedInfrastruktureinrichtung);
        } else {
          let savedInfrastruktureinrichtung = undefined;
          switch (infrastruktureinrichtung.value.infrastruktureinrichtungTyp) {
            case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Kinderkrippe:
            case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Kindergarten:
            case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.HausFuerKinder:
            case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Hort:
            case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Tagesheim:
              savedInfrastruktureinrichtung = await updateInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaeche(
                infrastruktureinrichtung.value,
              );
              break;
            case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Nachbarschaftstreff:
              savedInfrastruktureinrichtung = await updateInfrastruktureinrichtungBedarfsmeldungSozialplanung(
                infrastruktureinrichtung.value,
              );
              break;
            default:
              savedInfrastruktureinrichtung = await updateInfrastruktureinrichtung(infrastruktureinrichtung.value);
              break;
          }
          handleSuccess(savedInfrastruktureinrichtung);
        }
      }
    } else {
      toast.error(validationMessage, { timeout: false });
    }
  } else {
    toast.error("Es gibt noch Validierungsfehler");
  }
}

async function deleteInfrastruktureinrichtung(): Promise<void> {
  if (!_.isNil(infrastruktureinrichtungId)) {
    switch (infrastruktureinrichtung.value.infrastruktureinrichtungTyp) {
      case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Kinderkrippe:
      case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Kindergarten:
      case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.HausFuerKinder:
      case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Hort:
      case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Tagesheim:
        await deleteInfrastruktureinrichtungBedarfsmeldungKitaSchuleFlaecheById(infrastruktureinrichtungId);
        break;
      case InfrastruktureinrichtungDtoInfrastruktureinrichtungTypEnum.Nachbarschaftstreff:
        await deleteInfrastruktureinrichtungBedarfsmeldungSozialplanungById(infrastruktureinrichtungId);
        break;
      default:
        await deleteInfrastruktureinrichtungById(infrastruktureinrichtungId);
        break;
    }
    searchStore.removeSearchResultById(infrastruktureinrichtungId);
    returnToUebersicht("Die Infrastruktureinrichtung wurde erfolgreich gelöscht", TYPE.SUCCESS);
  }
}

function returnToUebersicht(message?: string, type?: TYPE): void {
  if (message && type) {
    toast(message, { type });
  }

  router.push("/");
}

function handleSuccess(dto: InfrastruktureinrichtungDto): void {
  if (isNew.value) {
    infrastruktureinrichtung.value = _.cloneDeep(dto);
    isNew.value = false;
    toast.success("Die Infrastruktureinrichtung wurde erfolgreich gespeichert");
  } else {
    infrastruktureinrichtung.value = dto;
    toast.success("Die Infrastruktureinrichtung wurde erfolgreich aktualisiert");
  }
  commonStore.enableButton();
}
</script>
