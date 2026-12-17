<template>
  <v-form ref="form">
    <default-layout resizable>
      <template #content>
        <bauleitplanverfahren-component
          v-if="isBauleitplanverfahrenFormularOpen"
          id="bauleitverfahren_component"
          v-model="selected"
          :is-new="isNew"
        />
        <baugenehmigungsverfahren-component
          v-else-if="isBaugenehmigungsverfahrenFormularOpen"
          id="baugenehmigungsverfahren_component"
          v-model="selected"
          :is-new="isNew"
        />
        <weiteres-verfahren-component
          v-else-if="isWeiteresVerfahrenFormularOpen"
          id="weiteres_verfahren_component"
          v-model="selected"
          :is-new="isNew"
        />
        <abfragevariante-bauleitplanverfahren-component
          v-else-if="isAbfragevarianteBauleitplanverfahrenFormularOpen"
          id="abfragevariante_bauleitplanverfahren_component"
          v-model="selected"
          :is-editable="isEditable"
          :anzeige-context-abfragevariante="anzeigeContextAbfragevariante"
        />
        <abfragevariante-baugenehmigungsverfahren-component
          v-else-if="isAbfragevarianteBaugenehmigungsverfahrenFormularOpen"
          id="abfragevariante_baugenehmigungsverfahren_component"
          v-model="selected"
          :is-editable="isEditable"
          :anzeige-context-abfragevariante="anzeigeContextAbfragevariante"
        />
        <abfragevariante-weiteres-verfahren-component
          v-else-if="isAbfragevarianteWeiteresVerfahrenFormularOpen"
          id="abfragevariante_weiteres_verfahren_component"
          v-model="selected"
          :is-editable="isEditable"
          :anzeige-context-abfragevariante="anzeigeContextAbfragevariante"
        />
        <bauabschnitt-component
          v-else-if="isBauabschnittFormularOpen"
          id="bauabschnitt_component"
          v-model="selected"
          :is-editable="isEditable"
        />
        <baugebiet-bauleitplanverfahren-component
          v-else-if="isBaugebietBauleitplanverfahrenFormularOpen"
          id="baugebiet_bauleitplanverfahren_component"
          v-model="selected"
          :is-editable="isEditable"
          :abfragevariante="abfragevarianteAncestor"
        />
        <baugebiet-baugenehmigungsverfahren-component
          v-else-if="isBaugebietBaugenehmigungsverfahrenFormularOpen"
          id="baugebiet_baugenehmigungsverfahren_component"
          v-model="selected"
          :is-editable="isEditable"
          :abfragevariante="abfragevarianteAncestor"
        />
        <baugebiet-weiteres-verfahren-component
          v-else-if="isBaugebietWeiteresVerfahrenFormularOpen"
          id="baugebiet_weiteres_verfahren_component"
          v-model="selected"
          :is-editable="isEditable"
          :abfragevariante="abfragevarianteAncestor"
        />
        <baurate-component
          v-else-if="isBaurateFormularOpen"
          id="baurate_component"
          v-model="selected"
          :is-editable="isEditable"
          :baugebiet="baugebietAncestor"
          :abfragevariante="abfragevarianteAncestor"
          :is-baugenehmigungsverfahren="isBaugenehmigungsverfahren"
        />
        <yes-no-dialog
          id="abfrage_yes_no_dialog_loeschen"
          v-model="isDeleteDialogAbfrageOpen"
          icon="mdi-delete-forever"
          dialogtitle="Hinweis"
          dialogtext="Hiermit wird die Abfrage und alle dazugehörigen Abfragevarianten unwiderruflich gelöscht."
          no-text="Abbrechen"
          yes-text="Löschen"
          @no="yesNoDialogDeleteAbfrageNo"
          @yes="yesNoDialogDeleteAbfrageYes"
        />
        <yes-no-dialog
          id="abfrage_yes_no_dialog_statusuebergang"
          ref="yesNoDialogStatusuebergang"
          v-model="isStatusUebergangDialogOpen"
          icon="mdi-account-arrow-right"
          dialogtitle="Hinweis"
          :dialogtext="dialogTextStatus"
          no-text="Abbrechen"
          :yes-text="'Zustimmen'"
          :anmerkung-max-length="anmerkungMaxLength"
          @anmerkung="changeAnmerkung($event)"
          @no="yesNoDialogStatusUebergangeNo"
          @yes="yesNoDialogStatusUebergangYes"
        />
        <yes-no-dialog
          id="abfrage_yes_no_dialog_save_leave"
          v-model="saveLeaveDialog"
          :dialogtitle="saveLeaveDialogTitle"
          :dialogtext="saveLeaveDialogText"
          :no-text="saveLeaveNoText"
          :yes-text="saveLeaveYesText"
          @yes="leave"
          @no="cancel"
        />
        <yes-no-dialog
          id="abfrage_abfragevariante_yes_no_dialog_loeschen"
          v-model="isDeleteDialogAbfragevarianteOpen"
          icon="mdi-delete-forever"
          dialogtitle="Hinweis"
          :dialogtext="deleteAbfragevarianteDialogText"
          no-text="Abbrechen"
          yes-text="Löschen"
          @no="yesNoDialogAbfragevarianteNo"
          @yes="yesNoDialogAbfragevarianteYes"
        />
        <yes-no-dialog
          id="abfrage_abfragevariante_bauabschnitt_yes_no_dialog_loeschen"
          v-model="isDeleteDialogBauabschnittOpen"
          icon="mdi-delete-forever"
          dialogtitle="Hinweis"
          :dialogtext="deleteBauabschnittDialogText"
          no-text="Abbrechen"
          yes-text="Löschen"
          @no="yesNoDialogBauabschnittNo"
          @yes="yesNoDialogBauabschnittYes"
        />
        <yes-no-dialog
          id="abfrage_abfragevariante_bauabschnitt_baugebiet_yes_no_dialog_loeschen"
          v-model="isDeleteDialogBaugebietOpen"
          icon="mdi-delete-forever"
          dialogtitle="Hinweis"
          :dialogtext="deleteBaugebietDialogText"
          no-text="Abbrechen"
          yes-text="Löschen"
          @no="yesNoDialogBaugebietNo"
          @yes="yesNoDialogBaugebietYes"
        />
        <yes-no-dialog
          id="abfrage_abfragevariante_bauabschnitt_baugebiet_baurate_yes_no_dialog_loeschen"
          v-model="isDeleteDialogBaurateOpen"
          icon="mdi-delete-forever"
          dialogtitle="Hinweis"
          :dialogtext="deleteBaurateDialogText"
          no-text="Abbrechen"
          yes-text="Löschen"
          @no="yesNoDialogBaurateNo"
          @yes="yesNoDialogBaurateYes"
        />
        <yes-no-dialog
          id="abfrage_abfragevariante_relevante_abfragevariante_dialog"
          v-model="isRelevanteAbfragevarianteDialogOpen"
          icon="mdi-marker"
          dialogtitle="Hinweis"
          :dialogtext="relevanteAbfragevarianteDialogText"
          no-text="Abbrechen"
          :yes-text="relevanteAbfragevarianteYesButtonText"
          @no="yesNoDialogRelevanteAbfragevarianteNo"
          @yes="yesNoDialogRelevanteAbfragevarianteYes"
        />
        <data-transfer-dialog
          id="abfrage_datenuebernahme"
          v-model="isDataTransferDialogOpen"
          :context="Context.ABFRAGE"
          @abfrage-uebernehmen="abfrageUebernehmen"
          @uebernahme-abbrechen="isDataTransferDialogOpen = false"
        />
      </template>
      <template #heading>
        <v-container>
          <v-row>
            <v-col
              cols="12"
              sm="11"
            >
              <v-tooltip location="bottom">
                <template #activator="{ props: tooltipProps }">
                  <v-icon
                    v-bind="tooltipProps"
                    color="green-lighten-1"
                    class="mr-1"
                  >
                    {{ iconArtAbfrage }}
                  </v-icon>
                </template>
                <span>{{ labelArtAbfrage }}</span>
              </v-tooltip>
              <span
                id="abfrage_displayName"
                class="text-h6 font-weight-bold"
              >
                {{ abfrage.displayName }}
              </span>
            </v-col>
            <v-col
              cols="12"
              sm="1"
            >
              <bearbeitungshistorie v-model="abfrage.bearbeitungshistorie" />
            </v-col>
          </v-row>
        </v-container>
      </template>
      <template #navigation>
        <abfrage-navigation-tree
          id="abfrage_navigation_tree"
          ref="abfrageNavigationTree"
          :abfrage="abfrage"
          :selected-item-id="selectedTreeItemId"
          :relevante-abfragevariante-id="relevanteAbfragevarianteId"
          @select-abfrage="handleSelectAbfrage"
          @select-abfragevariante="handleSelectAbfragevariante"
          @select-bauabschnitt="handleSelectBauabschnitt"
          @select-baugebiet="handleSelectBaugebiet"
          @select-baurate="handleSelectBaurate"
          @create-abfragevariante="handleCreateAbfragevariante"
          @create-abfragevariante-sachbearbeitung="handleCreateAbfragevarianteSachbearbeitung"
          @copy-abfragevariante="handleCopyAbfragevariante"
          @copy-abfragevariante-sachbearbeitung="handleCopyAbfragevarianteSachbearbeitung"
          @create-bauabschnitt="handleCreateBauabschnitt"
          @create-baugebiet="handleCreateBaugebiet"
          @create-baurate="handleCreateBaurate"
          @delete-abfragevariante="handleDeleteAbfragevariante"
          @delete-bauabschnitt="handleDeleteBauabschnitt"
          @delete-baugebiet="handleDeleteBaugebiet"
          @delete-baurate="handleDeleteBaurate"
          @set-abfragevariante-relevant="handleSetAbfragevarianteRelevant"
          @determine-bauraten-for-abfragevariante="handleDetermineBauratenForAbfragevariante"
          @determine-bauraten-for-baugebiet="handleDetermineBauratenForBaugebiet"
        />
        <v-spacer />
      </template>
      <template #action>
        <v-btn
          v-if="!isNew"
          id="abfrage_loeschen_button"
          class="my-4 px-1"
          color="primary"
          elevation="1"
          style="width: 200px"
          :disabled="!(isEditableByAbfrageerstellung || isEditableByAdmin)"
          @click="deleteAbfrage()"
        >
          Löschen
        </v-btn>
        <v-btn
          v-else
          id="abfrage_datenuebernahme_button"
          class="my-4 px-1"
          color="primary"
          elevation="1"
          style="width: 200px"
          :disabled="!isRoleAdminOrAbfrageerstellung"
          @click="isDataTransferDialogOpen = true"
        >
          Datenübernahme
        </v-btn>
        <v-alert
          v-if="isEntwurfHinweisVisible && isEditableByAbfrageerstellung"
          id="abfrage_entwurf_hinweis"
          type="info"
          density="compact"
          style="width: 200px; flex: 0 0 auto"
        >
          {{ entwurfHinweis }}
        </v-alert>
        <v-spacer />
        <v-btn
          v-for="(transition, index) in possibleTransitions"
          v-show="!isNew"
          :id="'abfrage_status_aenderung' + index + '_button'"
          :key="index"
          :disabled="isFormDirty"
          stacked
          color="secondary"
          class="mt-2 px-1"
          elevation="1"
          style="width: 200px; height: 36px"
          @click="statusUebergang(transition)"
        >
          {{ transition.buttonName }}
        </v-btn>
        <v-btn
          id="abfrage_speichern_button"
          class="mt-2 px-1"
          color="secondary"
          elevation="1"
          :disabled="
            (!isNew && !isFormDirty) || containsNotAllowedDokument(abfrage.dokumente) || commonStore.disableSaveButton
          "
          style="width: 200px"
          @click="saveAbfrage()"
        >
          {{ isNew || isEditableByAbfrageerstellung ? "Entwurf speichern" : "Aktualisieren" }}
        </v-btn>
        <v-btn
          id="abfrage_abbrechen_button"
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
import { computed, nextTick, onBeforeMount, ref, watch } from "vue";
import type { VForm } from "vuetify/components";
import {
  type AbfragevarianteBauleitplanverfahrenDto,
  type AbfragevarianteBaugenehmigungsverfahrenDto,
  type AbfragevarianteWeiteresVerfahrenDto,
  type BaurateDto,
  type BauleitplanverfahrenAngelegtDto,
  type BaugenehmigungsverfahrenAngelegtDto,
  type TransitionDto,
  AbfrageDtoArtAbfrageEnum,
  AbfragevarianteBauleitplanverfahrenDtoArtAbfragevarianteEnum,
  AbfragevarianteBaugenehmigungsverfahrenDtoArtAbfragevarianteEnum,
  AbfrageDto,
  BauleitplanverfahrenStartBearbeitungDto,
  BaugenehmigungsverfahrenStartBearbeitungDto,
  WeiteresVerfahrenStartBearbeitungDto,
  BauleitplanverfahrenEinpflegenBedarfsmeldungDto,
  BaugenehmigungsverfahrenEinpflegenBedarfsmeldungDto,
  WeiteresVerfahrenEinpflegenBedarfsmeldungDto,
  BauleitplanverfahrenEinplanungBedarfeDto,
  BaugenehmigungsverfahrenEinplanungBedarfeDto,
  WeiteresVerfahrenEinplanungBedarfeDto,
  WeiteresVerfahrenAngelegtDto,
} from "@/api/api-client/isi-backend";
import AbfrageNavigationTree from "@/components/abfragen/AbfrageNavigationTree.vue";
import BauleitplanverfahrenComponent from "@/components/abfragen/bauleitplanverfahren/BauleitplanverfahrenComponent.vue";
import BaugenehmigungsverfahrenComponent from "@/components/abfragen/baugenehmigungsverfahren/BaugenehmigungsverfahrenComponent.vue";
import WeiteresVerfahrenComponent from "@/components/abfragen/weiteresVerfahren/WeiteresVerfahrenComponent.vue";
import AbfragevarianteBauleitplanverfahrenComponent from "@/components/abfragevarianten/bauleitplanverfahren/AbfragevarianteBauleitplanverfahrenComponent.vue";
import AbfragevarianteBaugenehmigungsverfahrenComponent from "@/components/abfragevarianten/baugenehmigungsverfahren/AbfragevarianteBaugenehmigungsverfahrenComponent.vue";
import AbfragevarianteWeiteresVerfahrenComponent from "@/components/abfragevarianten/weiteresVerfahren/AbfragevarianteWeiteresVerfahrenComponent.vue";
import BauabschnittComponent from "@/components/bauabschnitte/BauabschnittComponent.vue";
import BaugebietBauleitplanverfahrenComponent from "@/components/baugebiete/bauleitplanverfahren/BaugebietBauleitplanverfahrenComponent.vue";
import BaugebietBaugenehmigungsverfahrenComponent from "@/components/baugebiete/baugenehmigungsverfahren/BaugebietBaugenehmigungsverfahrenComponent.vue";
import BaugebietWeiteresVerfahrenComponent from "@/components/baugebiete/weiteresVerfahren/BaugebietWeiteresVerfahrenComponent.vue";
import BaurateComponent from "@/components/bauraten/BaurateComponent.vue";
import YesNoDialog from "@/components/common/YesNoDialog.vue";
import DefaultLayout from "@/components/DefaultLayout.vue";
import DataTransferDialog from "@/components/common/DataTransferDialog.vue";
import BauleitplanverfahrenModel from "@/types/model/abfrage/BauleitplanverfahrenModel";
import BaugenehmigungsverfahrenModel from "@/types/model/abfrage/BaugenehmigungsverfahrenModel";
import WeiteresVerfahrenModel from "@/types/model/abfrage/WeiteresVerfahrenModel";
import AbfragevarianteBauleitplanverfahrenModel from "@/types/model/abfragevariante/AbfragevarianteBauleitplanverfahrenModel";
import AbfragevarianteBaugenehmigungsverfahrenModel from "@/types/model/abfragevariante/AbfragevarianteBaugenehmigungsverfahrenModel";
import AbfragevarianteWeiteresVerfahrenModel from "@/types/model/abfragevariante/AbfragevarianteWeiteresVerfahrenModel";
import BauabschnittModel from "@/types/model/bauabschnitte/BauabschnittModel";
import BaugebietModel from "@/types/model/baugebiete/BaugebietModel";
import BaurateModel from "@/types/model/bauraten/BaurateModel";
import { containsNotAllowedDokument } from "@/utils/DokumenteUtil";
import { isAllowedArtAbfrage } from "@/utils/AbfrageUtil";
import { getAbfrageArtLabel, getAbfrageIcon } from "@/utils/AbfrageIconUtil";
import {
  createAbfragevarianteBauleitplanverfahrenDto,
  createAbfragevarianteBaugenehmigungsverfahrenDto,
  createAbfragevarianteWeiteresVerfahrenDto,
  createBauabschnittDto,
  createBaugebietDto,
  createBaurateDto,
  createBauleitplanverfahrenDto,
  createBaugenehmigungsverfahrenDto,
  createWeiteresVerfahrenDto,
  createTechnicalBauabschnittDto,
  createTechnicalBaugebietDto,
} from "@/utils/Factories";
import {
  mapToBauleitplanverfahrenAngelegt,
  mapToBaugenehmigungsverfahrenAngelegt,
  mapToWeiteresVerfahrenAngelegt,
  copyAbfrageOrAbfragevariante,
  mapToBauleitplanverfahrenStartBearbeitungDto,
  mapToBaugenehmigungsverfahrenStartBearbeitungDto,
  mapToWeiteresVerfahrenStartBearbeitungDto,
  mapToBauleitplanverfahrenEinpflegenBedarfsmeldungDto,
  mapToBaugenehmigungsverfahrenEinpflegenBedarfsmeldungDto,
  mapToWeiteresVerfahrenEinpflegenBedarfsmeldungDto,
  mapToBauleitplanverfahrenEinplanungBedarfeDto,
  mapToBaugenehmigungsverfahrenEinplanungBedarfeDto,
  mapToWeiteresVerfahrenEinplanungBedarfeDto,
} from "@/utils/MapperUtil";
import _ from "lodash";
import { useToast, TYPE } from "vue-toastification";
import Bearbeitungshistorie from "@/components/common/Bearbeitungshistorie.vue";
import { findFaultInAbfrageForEntwurf, findFaultInAbfrageForSave } from "@/utils/Validators";
import { isPflichtfeldMeldung } from "@/utils/FieldValidationRules";
import { useSearchStore } from "@/stores/SearchStore";
import { Context } from "@/utils/Context";
import {
  type AbfrageDtoWithForm,
  type AbfrageTreeItem,
  type AnyAbfrageModel,
  type AnyAbfragevarianteModel,
  type AnyAbfrageDto,
  AnzeigeContextAbfragevariante,
  AbfrageFormType,
} from "@/types/common/Abfrage";
import { useRoute, useRouter } from "vue-router";
import { useSaveLeave } from "@/composables/SaveLeave";
import { createAbfrageTabTitleName, TAB_TITLE_ABFRAGE, useTabTitle } from "@/composables/TabTitle";
import { useTransitionApi } from "@/composables/requests/TransitionApi";
import { useAbfrageSecurity } from "@/composables/security/AbfrageSecurity";
import { useSecurity } from "@/composables/security/Security";
import { useBauvorhabenApi } from "@/composables/requests/BauvorhabenApi";
import { useAbfragenApi } from "@/composables/requests/AbfragenApi";
import { useStatusUebergangApi } from "@/composables/requests/StatusUebergangApi";
import { useBauratenApi } from "@/composables/requests/BauratenApi";
import { useCommonStore } from "@/stores/CommonStore";
import { getAbfragevariantenNrForContextAnzeigeAbfragevariante } from "@/utils/AbfragevarianteUtil";

const {
  saveLeaveDialog,
  saveLeaveDialogTitle,
  saveLeaveDialogText,
  saveLeaveNoText,
  saveLeaveYesText,
  isFormDirty,
  formChanged,
  cancel,
  leave,
} = useSaveLeave();
const commonStore = useCommonStore();
const {
  isEditableByAbfrageerstellung,
  isEditableBySachbearbeitung,
  isEditableByBedarfsmeldung,
  isBedarfsmeldungEditableByAbfrageerstellung,
  isEditableByAdmin,
  isEditableWithAnzeigeContextAbfragevariante,
} = useAbfrageSecurity();
const { isRoleAdminOrAbfrageerstellung } = useSecurity();
const {
  save,
  patchAngelegt,
  patchStartBearbeitung,
  patchEinpflegenBedarfsmeldung,
  patchEinplanungBedarfe,
  getById,
  deleteById,
  wvInBlvUebernehmenById,
  wvInBgvUebernehmenById,
  blvInBgvUebernehmenById,
} = useAbfragenApi();
const { getBauvorhabenById, changeRelevanteAbfragevariante } = useBauvorhabenApi();
const { determineBauraten } = useBauratenApi();
const { getTransitions } = useTransitionApi();
const { statusUebergangRequest } = useStatusUebergangApi();
const toast = useToast();
const searchStore = useSearchStore();
const route = useRoute();
const router = useRouter();

const RELEVANTE_ABFRAGEVARIANTE_DIALOG_TEXT_BASE = "Hiermit wird die vorhandene Markierung überschrieben.";
const TRANSITION_URL_ERLEDIGT_OHNE_FACHREFERAT = "erledigt-ohne-fachreferat";
let abfrageId: string = route.params.id as string;
let relevanteAbfragevarianteToBeSet: AnyAbfragevarianteModel | undefined;
let currentTransition: TransitionDto | undefined;
let anmerkung = "";

const abfrage = ref(new BauleitplanverfahrenModel(createBauleitplanverfahrenDto()));
const isNew = ref(true);
const selected = ref<AbfrageDtoWithForm>(abfrage.value);
const openForm = ref(AbfrageFormType.BAULEITPLANVERFAHREN);
const dialogTextStatus = ref("");
const possibleTransitions = ref<TransitionDto[]>([]);
const isDeleteDialogAbfrageOpen = ref(false);
const isStatusUebergangDialogOpen = ref(false);
const isDeleteDialogAbfragevarianteOpen = ref(false);
const isDeleteDialogBauabschnittOpen = ref(false);
const isDeleteDialogBaugebietOpen = ref(false);
const isDeleteDialogBaurateOpen = ref(false);
const isDataTransferDialogOpen = ref(false);
const isRelevanteAbfragevarianteDialogOpen = ref(false);
const relevanteAbfragevarianteId = ref<string | undefined>(undefined);
const relevanteAbfragevarianteDialogText = ref("");
const relevanteAbfragevarianteYesButtonText = ref("Ok");
const anzeigeContextAbfragevariante = ref(AnzeigeContextAbfragevariante.UNDEFINED);
const selectedTreeItemId = ref("");
const lastSelection = ref<{
  itemId: string;
  type: AbfrageFormType;
  context: AnzeigeContextAbfragevariante;
} | null>(null);
const treeItemToDelete = ref<AbfrageTreeItem | undefined>(undefined);
const anmerkungMaxLength = ref(0);
const abfragevarianteAncestor = ref<AnyAbfragevarianteModel>(
  new AbfragevarianteBauleitplanverfahrenModel(createAbfragevarianteBauleitplanverfahrenDto()),
);
const baugebietAncestor = ref<BaugebietModel>(new BaugebietModel(createBaugebietDto()));
const form = ref<VForm | null>(null);
const abfrageNavigationTree = ref<InstanceType<typeof AbfrageNavigationTree> | null>(null);
const yesNoDialogStatusuebergang = ref<typeof YesNoDialog | null>(null);

const isEditable = computed(() => isEditableWithAnzeigeContextAbfragevariante(anzeigeContextAbfragevariante.value));
const artAbfrage = computed(() => (isNew.value ? (route.query.art as string) : abfrage.value.artAbfrage));
const iconArtAbfrage = computed(() => getAbfrageIcon(artAbfrage.value));
const labelArtAbfrage = computed(() => getAbfrageArtLabel(artAbfrage.value));
const isBauleitplanverfahren = computed(() => artAbfrage.value === AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren);
const isBaugenehmigungsverfahren = computed(
  () => artAbfrage.value === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren,
);
const isWeiteresVerfahren = computed(() => artAbfrage.value === AbfrageDtoArtAbfrageEnum.WeiteresVerfahren);
/**
 * Hinweis, welche Angaben zum Speichern als Entwurf erforderlich sind. Er wird nach dem ersten erfolgreichen Speichern ausgeblendet.
 * Ein Baugenehmigungsverfahren hat keine Angabe zur SoBoN-Relevanz.
 */
const isEntwurfHinweisVisible = ref(true);
const entwurfHinweis = computed(() => {
  const pflichtangaben = isBaugenehmigungsverfahren.value
    ? "Name der Abfrage und Bearbeitungsfrist"
    : "Name der Abfrage, SoBoN-relevant und Bearbeitungsfrist";
  return `Zum Speichern als Entwurf genügen: ${pflichtangaben}. Angelegte Bauabschnitte, Baugebiete und Bauraten müssen vollständig sein, alle weiteren Pflichtfelder (*) werden erst bei der Freigabe geprüft.`;
});
const isBauleitplanverfahrenFormularOpen = computed(() => openForm.value === AbfrageFormType.BAULEITPLANVERFAHREN);
const isBaugenehmigungsverfahrenFormularOpen = computed(
  () => openForm.value === AbfrageFormType.BAUGENEHMIGUNGSVERFAHREN,
);
const isWeiteresVerfahrenFormularOpen = computed(() => openForm.value === AbfrageFormType.WEITERES_VERFAHREN);
const isAbfragevarianteBauleitplanverfahrenFormularOpen = computed(
  () => openForm.value === AbfrageFormType.ABFRAGEVARIANTE_BAULEITPLANVERFAHREN,
);
const isAbfragevarianteBaugenehmigungsverfahrenFormularOpen = computed(
  () => openForm.value === AbfrageFormType.ABFRAGEVARIANTE_BAUGENEHMIGUNGSVERFAHREN,
);
const isAbfragevarianteWeiteresVerfahrenFormularOpen = computed(
  () => openForm.value === AbfrageFormType.ABFRAGEVARIANTE_WEITERES_VERFAHREN,
);
const isBauabschnittFormularOpen = computed(() => openForm.value === AbfrageFormType.BAUABSCHNITT);
const isBaugebietBauleitplanverfahrenFormularOpen = computed(
  () => openForm.value === AbfrageFormType.BAUGEBIET_BAULEITPLANVERFAHREN,
);
const isBaugebietBaugenehmigungsverfahrenFormularOpen = computed(
  () => openForm.value === AbfrageFormType.BAUGEBIET_BAUGENEHMIGUNGSVERFAHREN,
);
const isBaugebietWeiteresVerfahrenFormularOpen = computed(
  () => openForm.value === AbfrageFormType.BAUGEBIET_WEITERES_VERFAHREN,
);
const isBaurateFormularOpen = computed(() => openForm.value === AbfrageFormType.BAURATE);

/**
 * Setzt den Tab-Titel auf "Abfrage: <Name>" bzw. bei geöffneter Abfragevariante auf "Abfrage: <Name> - <Variante>".
 * Beobachtet werden nur die Abfrage, das ausgewählte Element und das offene Formular selbst, nicht deren Inhalt.
 * Der Titel ändert sich daher nur beim Laden, Speichern oder Auswählen im Baum und nicht bei jeder Eingabe.
 */
useTabTitle(
  () => [abfrage.value, selected.value, openForm.value] as const,
  ([abfrage, selected, openForm]) =>
    createAbfrageTabTitleName(
      abfrage.name,
      openForm === AbfrageFormType.ABFRAGEVARIANTE_BAULEITPLANVERFAHREN ||
        openForm === AbfrageFormType.ABFRAGEVARIANTE_BAUGENEHMIGUNGSVERFAHREN ||
        openForm === AbfrageFormType.ABFRAGEVARIANTE_WEITERES_VERFAHREN
        ? (selected as AnyAbfragevarianteModel)
        : undefined,
    ),
  isNew,
  TAB_TITLE_ABFRAGE,
);

const deleteAbfragevarianteDialogText = computed(() => {
  const item = treeItemToDelete.value;
  if (item) {
    let name: string | undefined;
    if (isAbfragevarianteBaugenehmigungsverfahren(item, item.value)) {
      name = getAbfragevariantenNrForContextAnzeigeAbfragevariante(item.value, item.context);
    } else if (isAbfragevarianteBauleitplanverfahren(item, item.value)) {
      name = getAbfragevariantenNrForContextAnzeigeAbfragevariante(item.value, item.context);
    } else if (isAbfragevarianteWeiteresVerfahren(item, item.value)) {
      name = getAbfragevariantenNrForContextAnzeigeAbfragevariante(item.value, item.context);
    }
    if (name) {
      return `Hiermit wird die Abfragevariante Nr. ${name} und alle dazugehörigen Angaben unwiderruflich gelöscht.`;
    }
  }
  return "Hiermit wird die Abfragevariante und alle dazugehörigen Angaben unwiderruflich gelöscht.";
});

const deleteBauabschnittDialogText = computed(() => {
  const item = treeItemToDelete.value;
  if (item && isBauabschnitt(item, item.value) && item.value.bezeichnung) {
    return `Hiermit wird der Bauabschnitt "${item.value.bezeichnung}" und alle dazugehörigen Baugebiete unwiderruflich gelöscht.`;
  }
  return "Hiermit wird der Bauabschnitt und alle dazugehörigen Baugebiete unwiderruflich gelöscht.";
});

const deleteBaugebietDialogText = computed(() => {
  const item = treeItemToDelete.value;
  if (item && isBaugebiet(item, item.value) && item.value.bezeichnung) {
    return `Hiermit wird das Baugebiet "${item.value.bezeichnung}" und alle dazugehörigen Bauraten unwiderruflich gelöscht.`;
  }
  return "Hiermit wird das Baugebiet und alle dazugehörigen Bauraten unwiderruflich gelöscht.";
});

const deleteBaurateDialogText = computed(() => {
  const item = treeItemToDelete.value;
  if (item && isBaurate(item, item.value) && item.value.jahr) {
    return `Hiermit wird die Baurate für das Jahr ${item.value.jahr} unwiderruflich gelöscht.`;
  }
  return "Hiermit wird die Baurate unwiderruflich gelöscht.";
});

watch(
  abfrage,
  () => {
    searchStore.setSelectedAbfrage(abfrage.value);
  },
  { deep: true, immediate: true },
);

watch(
  () => abfrage.value.bauvorhaben,
  async (id) => {
    if (id) {
      const dto = await getBauvorhabenById(id);
      relevanteAbfragevarianteId.value = dto.relevanteAbfragevariante;
    }
  },
);

onBeforeMount(async () => {
  isNew.value = abfrageId === undefined;
  await resetAbfrage();
});

async function resetAbfrage(): Promise<void> {
  if (isNew.value) {
    if (isBauleitplanverfahren.value) {
      abfrage.value = new BauleitplanverfahrenModel(createBauleitplanverfahrenDto());
    } else if (isBaugenehmigungsverfahren.value) {
      abfrage.value = new BaugenehmigungsverfahrenModel(createBaugenehmigungsverfahrenDto());
    } else if (isWeiteresVerfahren.value) {
      abfrage.value = new WeiteresVerfahrenModel(createWeiteresVerfahrenDto());
    }
  } else {
    try {
      const dto = await getById(abfrageId);
      if (dto.artAbfrage === AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren) {
        abfrage.value = new BauleitplanverfahrenModel(dto);
      } else if (dto.artAbfrage === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren) {
        abfrage.value = new BaugenehmigungsverfahrenModel(dto);
      } else if (dto.artAbfrage === AbfrageDtoArtAbfrageEnum.WeiteresVerfahren) {
        abfrage.value = new WeiteresVerfahrenModel(dto);
      }
    } catch {
      searchStore.setSelectedAbfrage(undefined);
    }
    possibleTransitions.value = await getTransitions(abfrageId);
  }
  selectAbfrage();
}

function deleteAbfrage(): void {
  isDeleteDialogAbfrageOpen.value = true;
}

async function statusUebergang(transition: TransitionDto): Promise<void> {
  // Wenn Formular ungespeichert ist, sofort abbrechen (wie bisher in startStatusUebergang)
  if (isFormDirty.value) {
    toast.error("Bitte speichern vor einem Statusübergang");
    return;
  }

  // Zuerst Formular-Validierung (Vuetify etc.)
  const validationResult = await form.value?.validate();
  if (!validationResult?.valid) {
    // Falls Fehler existieren: direkte Fehlermeldung statt Dialog öffnen
    toast.error("Es gibt noch Validierungsfehler");
    return;
  }

  // Fachliche vollständige Prüfung vor dem Statusübergang
  const validationMessage: string | null = findFaultInAbfrageForSave(abfrage.value);
  if (!_.isNil(validationMessage)) {
    // Zeige ausführliche fachliche Fehlermeldung (bleibt konsistent mit Start-Workflow)
    toast.error(validationMessage, { timeout: false });
    return;
  }

  // Wenn alles validiert ist: Dialog vorbereiten und öffnen
  currentTransition = transition;
  anmerkungMaxLength.value = 0;
  dialogTextStatus.value = transition.dialogText as string;

  if (transition.url === TRANSITION_URL_ERLEDIGT_OHNE_FACHREFERAT) {
    // Verfügbare Zeichen = (maximale Zeichenanzahl) - (benutzte Zeichen) - (Zeilenumbruch)
    const availableLength = 2000 - (abfrage.value.anmerkung?.length ?? 0) - 1;
    if (availableLength > 0) {
      anmerkungMaxLength.value = availableLength;
      dialogTextStatus.value += " Sie können eine Anmerkung hinzufügen.";
    } else {
      dialogTextStatus.value += " Für eine Anmerkung gibt es im Anmerkungsfeld nicht mehr genug Platz.";
    }
  }

  isStatusUebergangDialogOpen.value = true;
}

function changeAnmerkung(test: string): void {
  anmerkung = test;
}

function yesNoDialogDeleteAbfrageYes(): void {
  deleteBauleitplanverfahren();
  yesNoDialogDeleteAbfrageNo();
}

function yesNoDialogDeleteAbfrageNo(): void {
  isDeleteDialogAbfrageOpen.value = false;
}

async function yesNoDialogStatusUebergangYes(): Promise<void> {
  if (!_.isNil(currentTransition)) {
    await startStatusUebergang(currentTransition);
  }
  yesNoDialogStatusUebergangeNo();
}

function yesNoDialogStatusUebergangeNo(): void {
  isStatusUebergangDialogOpen.value = false;
  yesNoDialogStatusuebergang.value?.resetTextarea();
  anmerkung = "";
}

function yesNoDialogAbfragevarianteYes(): void {
  removeAbfragevarianteFromAbfrage();
  yesNoDialogAbfragevarianteNo();
}

function yesNoDialogAbfragevarianteNo(): void {
  isDeleteDialogAbfragevarianteOpen.value = false;
}

async function deleteBauleitplanverfahren(): Promise<void> {
  await deleteById(abfrageId);
  searchStore.removeSearchResultById(abfrageId);
  returnToUebersicht("Die Abfrage wurde erfolgreich gelöscht", TYPE.SUCCESS);
}

function yesNoDialogBauabschnittYes(): void {
  removeBauabschnittFromAbfragevariante();
  yesNoDialogBauabschnittNo();
}

function yesNoDialogBauabschnittNo(): void {
  isDeleteDialogBauabschnittOpen.value = false;
}

function yesNoDialogBaugebietYes(): void {
  removeBaugebietFromBauabschnitt();
  yesNoDialogBaugebietNo();
}

function yesNoDialogBaugebietNo(): void {
  isDeleteDialogBaugebietOpen.value = false;
}

function yesNoDialogBaurateYes(): void {
  removeBaurateFromBaugebiet();
  yesNoDialogBaurateNo();
}

function yesNoDialogBaurateNo(): void {
  isDeleteDialogBaurateOpen.value = false;
}

async function yesNoDialogRelevanteAbfragevarianteYes(): Promise<void> {
  if (relevanteAbfragevarianteToBeSet) {
    await setRelevanteAbfragevariante(null);
    await setRelevanteAbfragevariante(relevanteAbfragevarianteToBeSet);
  }
  yesNoDialogRelevanteAbfragevarianteNo();
}

function yesNoDialogRelevanteAbfragevarianteNo(): void {
  isRelevanteAbfragevarianteDialogOpen.value = false;
}

async function saveAbfrage(): Promise<void> {
  // Im Status ANGELEGT wird die Abfrage als Entwurf gespeichert. Fehlende Pflichtangaben werden erst vor der Freigabe geprüft.
  const isEntwurf = isNew.value || isEditableByAbfrageerstellung.value;
  const validationResult = await form.value?.validate();
  const isFormValid = isEntwurf
    ? _.every(validationResult?.errors, (error) => _.every(error.errorMessages, isPflichtfeldMeldung))
    : validationResult?.valid;
  if (isFormValid) {
    const validationMessage: string | null = isEntwurf
      ? findFaultInAbfrageForEntwurf(abfrage.value)
      : findFaultInAbfrageForSave(abfrage.value);
    if (_.isNil(validationMessage)) {
      lastSelection.value = {
        itemId: selectedTreeItemId.value,
        type: openForm.value,
        context: anzeigeContextAbfragevariante.value,
      };

      commonStore.disableButton();
      if (isNew.value) {
        await handleSave(abfrage.value);
      } else if (isEditableByAbfrageerstellung.value) {
        await handlePatchAngelegt(abfrage.value);
      } else if (isEditableBySachbearbeitung.value) {
        await handlePatchStartBearbeitung(abfrage.value);
      } else if (isEditableByBedarfsmeldung.value) {
        await handlePatchEinpflegenBedarfsmeldung(abfrage.value);
      } else if (isBedarfsmeldungEditableByAbfrageerstellung.value) {
        await handlePatchEinplanungBedarfe(abfrage.value);
      }
    } else {
      toast.error(validationMessage, { timeout: false });
    }
  } else {
    toast.error("Es gibt noch Validierungsfehler");
  }
}

async function handleSave(model: AnyAbfrageModel): Promise<void> {
  let abfrageAngelegtDto:
    BauleitplanverfahrenAngelegtDto | BaugenehmigungsverfahrenAngelegtDto | WeiteresVerfahrenAngelegtDto | undefined =
    undefined;
  if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren) {
    abfrageAngelegtDto = mapToBauleitplanverfahrenAngelegt(model);
  } else if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren) {
    abfrageAngelegtDto = mapToBaugenehmigungsverfahrenAngelegt(model);
  } else {
    abfrageAngelegtDto = mapToWeiteresVerfahrenAngelegt(model);
  }
  const dto = await save(abfrageAngelegtDto);
  await handleSuccess(dto, true);
}

async function handlePatchAngelegt(model: AnyAbfrageModel): Promise<void> {
  let abfrageAngelegtDto:
    BauleitplanverfahrenAngelegtDto | BaugenehmigungsverfahrenAngelegtDto | WeiteresVerfahrenAngelegtDto | undefined =
    undefined;
  if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren) {
    abfrageAngelegtDto = mapToBauleitplanverfahrenAngelegt(model);
  } else if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren) {
    abfrageAngelegtDto = mapToBaugenehmigungsverfahrenAngelegt(model);
  } else {
    abfrageAngelegtDto = mapToWeiteresVerfahrenAngelegt(model);
  }
  const dto = await patchAngelegt(abfrageAngelegtDto, abfrageId);
  await handleSuccess(dto, true);
}

async function handlePatchStartBearbeitung(model: AnyAbfrageModel): Promise<void> {
  let abfrageStartBearbeitungDto:
    | BauleitplanverfahrenStartBearbeitungDto
    | BaugenehmigungsverfahrenStartBearbeitungDto
    | WeiteresVerfahrenStartBearbeitungDto
    | undefined = undefined;
  if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren) {
    abfrageStartBearbeitungDto = mapToBauleitplanverfahrenStartBearbeitungDto(model);
  } else if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren) {
    abfrageStartBearbeitungDto = mapToBaugenehmigungsverfahrenStartBearbeitungDto(model);
  } else {
    abfrageStartBearbeitungDto = mapToWeiteresVerfahrenStartBearbeitungDto(model);
  }
  const dto = await patchStartBearbeitung(abfrageStartBearbeitungDto, abfrageId);
  await handleSuccess(dto, true);
}

async function handlePatchEinpflegenBedarfsmeldung(model: AnyAbfrageModel): Promise<void> {
  let abfrageEinpflegenBedarfsmeldungDto:
    | BauleitplanverfahrenEinpflegenBedarfsmeldungDto
    | BaugenehmigungsverfahrenEinpflegenBedarfsmeldungDto
    | WeiteresVerfahrenEinpflegenBedarfsmeldungDto
    | undefined = undefined;
  if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren) {
    abfrageEinpflegenBedarfsmeldungDto = mapToBauleitplanverfahrenEinpflegenBedarfsmeldungDto(model);
  } else if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren) {
    abfrageEinpflegenBedarfsmeldungDto = mapToBaugenehmigungsverfahrenEinpflegenBedarfsmeldungDto(model);
  } else {
    abfrageEinpflegenBedarfsmeldungDto = mapToWeiteresVerfahrenEinpflegenBedarfsmeldungDto(model);
  }
  const dto = await patchEinpflegenBedarfsmeldung(abfrageEinpflegenBedarfsmeldungDto, abfrageId);
  await handleSuccess(dto, true);
}

async function handlePatchEinplanungBedarfe(model: AnyAbfrageModel): Promise<void> {
  let abfrageEinplanungBedarfeDto:
    | BauleitplanverfahrenEinplanungBedarfeDto
    | BaugenehmigungsverfahrenEinplanungBedarfeDto
    | WeiteresVerfahrenEinplanungBedarfeDto
    | undefined = undefined;
  if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren) {
    abfrageEinplanungBedarfeDto = mapToBauleitplanverfahrenEinplanungBedarfeDto(model);
  } else if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren) {
    abfrageEinplanungBedarfeDto = mapToBaugenehmigungsverfahrenEinplanungBedarfeDto(model);
  } else {
    abfrageEinplanungBedarfeDto = mapToWeiteresVerfahrenEinplanungBedarfeDto(model);
  }
  const dto = await patchEinplanungBedarfe(abfrageEinplanungBedarfeDto, abfrageId);
  await handleSuccess(dto, true);
}

async function handleSuccess(dto: AnyAbfrageDto, showToast: boolean): Promise<void> {
  if (dto.artAbfrage === AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren) {
    abfrage.value = new BauleitplanverfahrenModel(dto);
  } else if (dto.artAbfrage === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren) {
    abfrage.value = new BaugenehmigungsverfahrenModel(dto);
  } else if (dto.artAbfrage === AbfrageDtoArtAbfrageEnum.WeiteresVerfahren) {
    abfrage.value = new WeiteresVerfahrenModel(dto);
  }

  if (isNew.value) {
    toast.success(`Die Abfrage wurde erfolgreich gespeichert`);
    isNew.value = false;
    abfrageId = !_.isNil(dto.id) ? dto.id : "";
    possibleTransitions.value = await getTransitions(abfrageId);
    selectAbfrage();
  } else if (showToast) {
    toast.success(`Die Abfrage wurde erfolgreich aktualisiert`);
  }

  await nextTick();
  restoreSelectionAfterSave();
  // Beim Speichern eines Entwurfs blockieren fehlende Pflichtangaben nicht. Deren Markierungen werden daher entfernt.
  form.value?.resetValidation();
  isEntwurfHinweisVisible.value = false;
  commonStore.enableButton();
}

function restoreSelectionAfterSave(): void {
  if (!lastSelection.value) {
    selectAbfrage();
    return;
  }

  const treeItem = abfrageNavigationTree.value?.findTreeItemById(lastSelection.value.itemId);

  if (treeItem) {
    if (treeItem.id === "") {
      selectAbfrage();
    } else if (isBaugebiet(treeItem, treeItem.value)) {
      handleSelectBaugebiet(treeItem);
    } else if (isBaurate(treeItem, treeItem.value)) {
      handleSelectBaurate(treeItem);
    } else {
      selectItem(treeItem);
    }
  } else {
    selectAbfrage();
  }
}

async function startStatusUebergang(transition: TransitionDto) {
  if (!isFormDirty.value) {
    if ((await form.value?.validate())?.valid) {
      let toastMessage = "Die Abfrage hatte einen erfolgreichen Statuswechsel";
      if (transition.url === TRANSITION_URL_ERLEDIGT_OHNE_FACHREFERAT) {
        toastMessage = "Die Abfrage wird ohne Einbindung der Fachreferate abgeschlossen";
      }
      const validationMessage: string | null = findFaultInAbfrageForSave(abfrage.value);
      if (_.isNil(validationMessage)) {
        const response = await statusUebergangRequest(transition, abfrageId, anmerkung);
        if (response.ok) {
          if (transition.url !== "in-bearbeitung-setzen") {
            returnToUebersicht(toastMessage, TYPE.SUCCESS);
          } else {
            resetAbfrage();
          }
        }
      } else {
        toast.error(validationMessage, { timeout: false });
      }
    } else {
      toast.error("Es gibt noch Validierungsfehler");
    }
  } else {
    toast.error("Bitte speichern vor einem Statusübergang");
  }
}

async function setRelevanteAbfragevariante(abfragevariante: AnyAbfragevarianteModel | null): Promise<void> {
  if (_.isNil(abfragevariante)) {
    const bauvorhabenId = abfrage.value.bauvorhaben;
    if (bauvorhabenId) {
      const bauvorhaben = await getBauvorhabenById(bauvorhabenId);
      const relevanteAbfragevariante = bauvorhaben.relevanteAbfragevariante;
      if (relevanteAbfragevariante) {
        await changeRelevanteAbfragevariante(relevanteAbfragevariante);
      }
    }
    return;
  }

  if (abfragevariante.id) {
    const result = await changeRelevanteAbfragevariante(abfragevariante.id);
    if (typeof result !== "string") {
      const relevanteId = result.relevanteAbfragevariante;
      relevanteAbfragevarianteId.value = relevanteId;
      toast.success(
        `Die Abfragevariante ${abfragevariante.name} in Abfrage ${abfrage.value.displayName} ist nun ${
          relevanteId ? "relevant" : "nicht mehr relevant"
        }.`,
      );
    } else {
      relevanteAbfragevarianteToBeSet = abfragevariante;
      if (
        result ===
        "Die Abfrage ist keinem Bauvorhaben zugeordnet. Somit kann keine Abfragevariante als relevant markiert werden."
      ) {
        relevanteAbfragevarianteDialogText.value = result;
        relevanteAbfragevarianteYesButtonText.value = "Ok";
      } else {
        relevanteAbfragevarianteDialogText.value = result + " " + RELEVANTE_ABFRAGEVARIANTE_DIALOG_TEXT_BASE;
        relevanteAbfragevarianteYesButtonText.value = "Überschreiben";
      }
      isRelevanteAbfragevarianteDialogOpen.value = true;
    }
  } else {
    toast.error("Bitte speichern vor Relevantsetzung einer Abfragevariante");
  }
}

function returnToUebersicht(message?: string, type?: TYPE): void {
  if (message && type) {
    toast(message, { type });
  }
  router.push("/");
}

function handleSelectAbfrage(): void {
  selectAbfrage();
}

function handleSelectAbfragevariante(item: AbfrageTreeItem): void {
  selectItem(item);
}

function handleSelectBauabschnitt(item: AbfrageTreeItem): void {
  selectItem(item);
}

function handleSelectBaugebiet(item: AbfrageTreeItem): void {
  const abfragevariante = getFirstAncestorOfTypeAbfragevariante(item);

  if (abfragevariante) {
    abfragevarianteAncestor.value = abfragevariante;
    selectItem(item);
  }
}

function handleSelectBaurate(item: AbfrageTreeItem): void {
  const abfragevariante = getFirstAncestorOfTypeAbfragevariante(item);
  const baugebiet = getFirstAncestorOfTypeBaugebiet(item);

  if (abfragevariante && baugebiet) {
    abfragevarianteAncestor.value = abfragevariante;
    baugebietAncestor.value = baugebiet;
    selectItem(item);
  }
}

function handleCreateAbfragevariante(parent: AbfrageTreeItem): void {
  const abfragevariante = createAbfragevarianteModel();
  if (!_.isNil(abfragevariante)) {
    if (isBauleitplanverfahren.value) {
      (abfrage.value as BauleitplanverfahrenModel).abfragevariantenBauleitplanverfahren?.push(abfragevariante);
      renumberingAbfragevarianten((abfrage.value as BauleitplanverfahrenModel).abfragevariantenBauleitplanverfahren);
    } else if (isBaugenehmigungsverfahren.value) {
      (abfrage.value as BaugenehmigungsverfahrenModel).abfragevariantenBaugenehmigungsverfahren?.push(abfragevariante);
      renumberingAbfragevarianten(
        (abfrage.value as BaugenehmigungsverfahrenModel).abfragevariantenBaugenehmigungsverfahren,
      );
    } else {
      (abfrage.value as WeiteresVerfahrenModel).abfragevariantenWeiteresVerfahren?.push(abfragevariante);
      renumberingAbfragevarianten((abfrage.value as WeiteresVerfahrenModel).abfragevariantenWeiteresVerfahren);
    }
    formChanged();
    selectCreatedEntity(
      abfragevariante,
      getAbfrageFormTypeAbfragevariante(abfragevariante),
      parent,
      AnzeigeContextAbfragevariante.ABFRAGEVARIANTE,
    );
  }
}

function handleCreateAbfragevarianteSachbearbeitung(parent: AbfrageTreeItem): void {
  const abfragevariante = createAbfragevarianteModel();
  if (!_.isNil(abfragevariante)) {
    if (isBauleitplanverfahren.value) {
      const bauleitplanverfahren = abfrage.value as BauleitplanverfahrenModel;
      const abfragevarianteBauleitplanverfahren = abfragevariante as AbfragevarianteBauleitplanverfahrenModel;
      if (!_.isNil(bauleitplanverfahren.bauratenmethodikVorbelegung)) {
        abfragevarianteBauleitplanverfahren.sobonBerechnung.bauratenmethodik =
          bauleitplanverfahren.bauratenmethodikVorbelegung;
      }
      bauleitplanverfahren.abfragevariantenSachbearbeitungBauleitplanverfahren?.push(abfragevariante);
      renumberingAbfragevarianten(bauleitplanverfahren.abfragevariantenSachbearbeitungBauleitplanverfahren);
    } else if (isBaugenehmigungsverfahren.value) {
      (abfrage.value as BaugenehmigungsverfahrenModel).abfragevariantenSachbearbeitungBaugenehmigungsverfahren?.push(
        abfragevariante,
      );
      renumberingAbfragevarianten(
        (abfrage.value as BaugenehmigungsverfahrenModel).abfragevariantenSachbearbeitungBaugenehmigungsverfahren,
      );
    } else {
      (abfrage.value as WeiteresVerfahrenModel).abfragevariantenSachbearbeitungWeiteresVerfahren?.push(abfragevariante);
      renumberingAbfragevarianten(
        (abfrage.value as WeiteresVerfahrenModel).abfragevariantenSachbearbeitungWeiteresVerfahren,
      );
    }
    formChanged();
    selectCreatedEntity(
      abfragevariante,
      getAbfrageFormTypeAbfragevariante(abfragevariante),
      parent,
      AnzeigeContextAbfragevariante.ABFRAGEVARIANTE_SACHBEARBEITUNG,
    );
  }
}

function handleCopyAbfragevariante(abfragevariante: AbfrageTreeItem): void {
  const copy = copyAbfrageOrAbfragevariante(abfragevariante.value) as AnyAbfragevarianteModel;
  if (isBauleitplanverfahren.value) {
    (abfrage.value as BauleitplanverfahrenModel).abfragevariantenBauleitplanverfahren?.push(copy);
    renumberingAbfragevarianten((abfrage.value as BauleitplanverfahrenModel).abfragevariantenBauleitplanverfahren);
  } else if (isBaugenehmigungsverfahren.value) {
    (abfrage.value as BaugenehmigungsverfahrenModel).abfragevariantenBaugenehmigungsverfahren?.push(copy);
    renumberingAbfragevarianten(
      (abfrage.value as BaugenehmigungsverfahrenModel).abfragevariantenBaugenehmigungsverfahren,
    );
  } else {
    (abfrage.value as WeiteresVerfahrenModel).abfragevariantenWeiteresVerfahren?.push(copy);
    renumberingAbfragevarianten((abfrage.value as WeiteresVerfahrenModel).abfragevariantenWeiteresVerfahren);
  }
  formChanged();
  selectCreatedEntity(
    copy,
    getAbfrageFormTypeAbfragevariante(copy),
    abfragevariante.parent!,
    AnzeigeContextAbfragevariante.ABFRAGEVARIANTE,
  );
}

function handleCopyAbfragevarianteSachbearbeitung(abfragevariante: AbfrageTreeItem): void {
  const copy = copyAbfrageOrAbfragevariante(abfragevariante.value) as AnyAbfragevarianteModel;
  if (isBauleitplanverfahren.value) {
    (abfrage.value as BauleitplanverfahrenModel).abfragevariantenSachbearbeitungBauleitplanverfahren?.push(copy);
    renumberingAbfragevarianten(
      (abfrage.value as BauleitplanverfahrenModel).abfragevariantenSachbearbeitungBauleitplanverfahren,
    );
  } else if (isBaugenehmigungsverfahren.value) {
    (abfrage.value as BaugenehmigungsverfahrenModel).abfragevariantenSachbearbeitungBaugenehmigungsverfahren?.push(
      copy,
    );
    renumberingAbfragevarianten(
      (abfrage.value as BaugenehmigungsverfahrenModel).abfragevariantenSachbearbeitungBaugenehmigungsverfahren,
    );
  } else {
    (abfrage.value as WeiteresVerfahrenModel).abfragevariantenSachbearbeitungWeiteresVerfahren?.push(copy);
    renumberingAbfragevarianten(
      (abfrage.value as WeiteresVerfahrenModel).abfragevariantenSachbearbeitungWeiteresVerfahren,
    );
  }
  formChanged();
  selectCreatedEntity(
    copy,
    getAbfrageFormTypeAbfragevariante(copy),
    abfragevariante.parent!,
    AnzeigeContextAbfragevariante.ABFRAGEVARIANTE_SACHBEARBEITUNG,
  );
}

function getAbfrageFormTypeAbfragevariante(abfragevariante: AnyAbfragevarianteModel): AbfrageFormType {
  if (
    abfragevariante.artAbfragevariante ===
    AbfragevarianteBauleitplanverfahrenDtoArtAbfragevarianteEnum.Bauleitplanverfahren
  ) {
    return AbfrageFormType.ABFRAGEVARIANTE_BAULEITPLANVERFAHREN;
  } else if (
    abfragevariante.artAbfragevariante ===
    AbfragevarianteBaugenehmigungsverfahrenDtoArtAbfragevarianteEnum.Baugenehmigungsverfahren
  ) {
    return AbfrageFormType.ABFRAGEVARIANTE_BAUGENEHMIGUNGSVERFAHREN;
  } else {
    return AbfrageFormType.ABFRAGEVARIANTE_WEITERES_VERFAHREN;
  }
}

function createAbfragevarianteModel(): AnyAbfragevarianteModel | undefined {
  if (isBauleitplanverfahren.value) {
    return new AbfragevarianteBauleitplanverfahrenModel(createAbfragevarianteBauleitplanverfahrenDto());
  } else if (isBaugenehmigungsverfahren.value) {
    return new AbfragevarianteBaugenehmigungsverfahrenModel(createAbfragevarianteBaugenehmigungsverfahrenDto());
  } else if (isWeiteresVerfahren.value) {
    return new AbfragevarianteWeiteresVerfahrenModel(createAbfragevarianteWeiteresVerfahrenDto());
  } else {
    return undefined;
  }
}

function handleCreateBauabschnitt(parent: AbfrageTreeItem): void {
  const abfragevariante = parent.value;
  if (
    isAbfragevarianteBauleitplanverfahren(parent, abfragevariante) ||
    isAbfragevarianteBaugenehmigungsverfahren(parent, abfragevariante) ||
    isAbfragevarianteWeiteresVerfahren(parent, abfragevariante)
  ) {
    if (_.isNil(abfragevariante.bauabschnitte)) {
      abfragevariante.bauabschnitte = [];
    }

    const bauabschnitt = new BauabschnittModel(createBauabschnittDto());
    abfragevariante.bauabschnitte.push(bauabschnitt);
    formChanged();
    selectCreatedEntity(bauabschnitt, AbfrageFormType.BAUABSCHNITT, parent, parent.context);
  }
}

function handleCreateBaugebiet(parent: AbfrageTreeItem): void {
  let bauabschnitt: BauabschnittModel | undefined;
  if (
    isAbfragevarianteBauleitplanverfahren(parent, parent.value) ||
    isAbfragevarianteBaugenehmigungsverfahren(parent, parent.value) ||
    isAbfragevarianteWeiteresVerfahren(parent, parent.value)
  ) {
    bauabschnitt = getTechnicalBauabschnitt(parent.value);
  } else if (isBauabschnitt(parent, parent.value)) {
    bauabschnitt = parent.value;
  }

  if (bauabschnitt) {
    const baugebiet = new BaugebietModel(createBaugebietDto());
    const abfragevariante = getFirstAncestorOfTypeAbfragevariante(parent)!;
    baugebiet.realisierungVon = abfragevariante.realisierungVon!;
    bauabschnitt.baugebiete.push(baugebiet);
    abfragevarianteAncestor.value = abfragevariante;
    formChanged();
    selectCreatedEntity(baugebiet, getAbfrageFormTypeBaugebiet(abfragevariante), parent, parent.context);
  }
}

function getAbfrageFormTypeBaugebiet(abfragevariante: AnyAbfragevarianteModel): AbfrageFormType {
  if (
    abfragevariante.artAbfragevariante ===
    AbfragevarianteBauleitplanverfahrenDtoArtAbfragevarianteEnum.Bauleitplanverfahren
  ) {
    return AbfrageFormType.BAUGEBIET_BAULEITPLANVERFAHREN;
  } else if (
    abfragevariante.artAbfragevariante ===
    AbfragevarianteBaugenehmigungsverfahrenDtoArtAbfragevarianteEnum.Baugenehmigungsverfahren
  ) {
    return AbfrageFormType.BAUGEBIET_BAUGENEHMIGUNGSVERFAHREN;
  } else {
    return AbfrageFormType.BAUGEBIET_WEITERES_VERFAHREN;
  }
}

function handleCreateBaurate(parent: AbfrageTreeItem): void {
  let baugebiet: BaugebietModel | undefined;
  if (
    isAbfragevarianteBauleitplanverfahren(parent, parent.value) ||
    isAbfragevarianteBaugenehmigungsverfahren(parent, parent.value) ||
    isAbfragevarianteWeiteresVerfahren(parent, parent.value)
  ) {
    baugebiet = getTechnicalBaugebiet(parent.value);
  } else if (isBaugebiet(parent, parent.value)) {
    baugebiet = parent.value;
  }

  if (baugebiet) {
    const baurate = new BaurateModel(createBaurateDto());
    const abfragevariante = getFirstAncestorOfTypeAbfragevariante(parent)!;
    baugebiet.bauraten.push(baurate);
    abfragevarianteAncestor.value = abfragevariante;
    baugebietAncestor.value = baugebiet;
    formChanged();
    selectCreatedEntity(baurate, AbfrageFormType.BAURATE, parent, parent.context);
  }
}

function handleDeleteAbfragevariante(item: AbfrageTreeItem): void {
  treeItemToDelete.value = item;
  isDeleteDialogAbfragevarianteOpen.value = true;
}

function handleDeleteBauabschnitt(item: AbfrageTreeItem): void {
  treeItemToDelete.value = item;
  isDeleteDialogBauabschnittOpen.value = true;
}

function handleDeleteBaugebiet(item: AbfrageTreeItem): void {
  treeItemToDelete.value = item;
  isDeleteDialogBaugebietOpen.value = true;
}

function handleDeleteBaurate(item: AbfrageTreeItem): void {
  treeItemToDelete.value = item;
  isDeleteDialogBaurateOpen.value = true;
}

function removeAbfragevarianteFromAbfrage(): void {
  if (
    treeItemToDelete.value &&
    (isAbfragevarianteBauleitplanverfahren(treeItemToDelete.value, treeItemToDelete.value.value) ||
      isAbfragevarianteBaugenehmigungsverfahren(treeItemToDelete.value, treeItemToDelete.value.value) ||
      isAbfragevarianteWeiteresVerfahren(treeItemToDelete.value, treeItemToDelete.value.value))
  ) {
    const context = treeItemToDelete.value.context;

    let abfragevarianten = undefined;
    if (isBauleitplanverfahren.value) {
      abfragevarianten = (abfrage.value as BauleitplanverfahrenModel).abfragevariantenBauleitplanverfahren;
    } else if (isBaugenehmigungsverfahren.value) {
      abfragevarianten = (abfrage.value as BaugenehmigungsverfahrenModel).abfragevariantenBaugenehmigungsverfahren;
    } else {
      abfragevarianten = (abfrage.value as WeiteresVerfahrenModel).abfragevariantenWeiteresVerfahren;
    }

    let abfragevariantenSachbearbeitung = undefined;
    if (isBauleitplanverfahren.value) {
      abfragevariantenSachbearbeitung = (abfrage.value as BauleitplanverfahrenModel)
        .abfragevariantenSachbearbeitungBauleitplanverfahren;
    } else if (isBaugenehmigungsverfahren.value) {
      abfragevariantenSachbearbeitung = (abfrage.value as BaugenehmigungsverfahrenModel)
        .abfragevariantenSachbearbeitungBaugenehmigungsverfahren;
    } else {
      abfragevariantenSachbearbeitung = (abfrage.value as WeiteresVerfahrenModel)
        .abfragevariantenSachbearbeitungWeiteresVerfahren;
    }

    const abfragevariantenContext =
      context === AnzeigeContextAbfragevariante.ABFRAGEVARIANTE ? abfragevarianten! : abfragevariantenSachbearbeitung!;
    _.remove(abfragevariantenContext, (abfragevariante) => abfragevariante === treeItemToDelete.value!.value);
    renumberingAbfragevarianten(abfragevariantenContext);
    formChanged();
    selectItem(treeItemToDelete.value.parent!);
    treeItemToDelete.value = undefined;
  }
}

function removeBauabschnittFromAbfragevariante(): void {
  if (treeItemToDelete.value && isBauabschnitt(treeItemToDelete.value, treeItemToDelete.value.value)) {
    const abfragevariante = getFirstAncestorOfTypeAbfragevariante(treeItemToDelete.value);
    if (abfragevariante && abfragevariante.bauabschnitte) {
      _.remove(abfragevariante.bauabschnitte, (bauabschnitt) => bauabschnitt === treeItemToDelete.value!.value);
      // Ersetzt das Array-Objekt, um eine Aktualisierung hervorzurufen.
      abfragevariante.bauabschnitte = [...abfragevariante.bauabschnitte];
      formChanged();
      selectItem(treeItemToDelete.value.parent!);
      treeItemToDelete.value = undefined;
    }
  }
}

function removeBaugebietFromBauabschnitt(): void {
  if (treeItemToDelete.value && isBaugebiet(treeItemToDelete.value, treeItemToDelete.value.value)) {
    const bauabschnitt = getFirstAncestorOfTypeBauabschnitt(treeItemToDelete.value);
    if (bauabschnitt) {
      _.remove(bauabschnitt.baugebiete, (baugebiet) => baugebiet === treeItemToDelete.value!.value);
      // Ersetzt das Array-Objekt, um eine Aktualisierung hervorzurufen.
      clearTechnicalEntities(getFirstAncestorOfTypeAbfragevariante(treeItemToDelete.value)!);
      bauabschnitt.baugebiete = [...bauabschnitt.baugebiete];
      formChanged();
      selectItem(treeItemToDelete.value.parent!);
      treeItemToDelete.value = undefined;
    }
  }
}

function removeBaurateFromBaugebiet(): void {
  if (treeItemToDelete.value && isBaurate(treeItemToDelete.value, treeItemToDelete.value.value)) {
    const baugebiet = getFirstAncestorOfTypeBaugebiet(treeItemToDelete.value);
    if (baugebiet) {
      _.remove(baugebiet.bauraten, (baurate) => baurate === treeItemToDelete.value!.value);
      clearTechnicalEntities(getFirstAncestorOfTypeAbfragevariante(treeItemToDelete.value)!);
      // Ersetzt das Array-Objekt, um eine Aktualisierung hervorzurufen.
      baugebiet.bauraten = [...baugebiet.bauraten];
      formChanged();
      selectItem(treeItemToDelete.value.parent!);
      treeItemToDelete.value = undefined;
    }
  }
}

async function handleSetAbfragevarianteRelevant(item: AbfrageTreeItem): Promise<void> {
  const abfragevariante = item.value;
  if (
    isAbfragevarianteBauleitplanverfahren(item, abfragevariante) ||
    isAbfragevarianteBaugenehmigungsverfahren(item, abfragevariante) ||
    isAbfragevarianteWeiteresVerfahren(item, abfragevariante)
  ) {
    await setRelevanteAbfragevariante(abfragevariante);
  }
}

async function handleDetermineBauratenForAbfragevariante(item: AbfrageTreeItem): Promise<void> {
  const abfragevariante = item.value;

  if (
    isAbfragevarianteBauleitplanverfahren(item, abfragevariante) ||
    isAbfragevarianteBaugenehmigungsverfahren(item, abfragevariante) ||
    isAbfragevarianteWeiteresVerfahren(item, abfragevariante)
  ) {
    const bauraten = await determineBauraten(
      abfragevariante.realisierungVon!,
      abfragevariante.weGesamt,
      abfragevariante.gfWohnenGesamt,
    );
    const technicalBaugebiet = getTechnicalBaugebiet(abfragevariante);
    if (abfragevariante.bauabschnitte && !_.isNil(technicalBaugebiet)) {
      technicalBaugebiet.bauraten = bauraten.map((baurate: BaurateDto) => new BaurateModel(baurate));
      abfragevariante.bauabschnitte[0].baugebiete = [technicalBaugebiet];
      formChanged();
    }
  }
}

async function handleDetermineBauratenForBaugebiet(item: AbfrageTreeItem): Promise<void> {
  const baugebiet = item.value;

  if (isBaugebiet(item, baugebiet)) {
    const bauraten = await determineBauraten(baugebiet.realisierungVon, baugebiet.weGeplant, baugebiet.gfWohnenGeplant);
    baugebiet.bauraten = bauraten.map((baurate: BaurateDto) => new BaurateModel(baurate));
    formChanged();
  }
}

/*
 * Diese "Ancestor"-Methoden sind prinzipiell dafür da, einen Vorfahren von einem bestimmten Typ zu finden.
 * Jedoch können sie auch das übergebene Item selbst zurückgeben, wenn es dem Typen entspricht.
 */
function getFirstAncestorOfTypeAbfragevariante(item: AbfrageTreeItem): AnyAbfragevarianteModel | undefined {
  while (item.parent) {
    if (
      isAbfragevarianteBauleitplanverfahren(item, item.value) ||
      isAbfragevarianteBaugenehmigungsverfahren(item, item.value) ||
      isAbfragevarianteWeiteresVerfahren(item, item.value)
    ) {
      return item.value;
    }
    item = item.parent;
  }

  return undefined;
}

function getFirstAncestorOfTypeBauabschnitt(item: AbfrageTreeItem): BauabschnittModel | undefined {
  if (isBauabschnitt(item, item.value)) {
    return item.value;
  }

  const parent = item.parent;
  if (parent) {
    if (
      isAbfragevarianteBauleitplanverfahren(parent, parent.value) ||
      isAbfragevarianteBaugenehmigungsverfahren(parent, parent.value) ||
      isAbfragevarianteWeiteresVerfahren(parent, parent.value)
    ) {
      return getTechnicalBauabschnitt(parent.value);
    } else if (isBauabschnitt(parent, parent.value)) {
      return parent.value;
    } else if (isBaugebiet(parent, parent.value)) {
      if (parent.parent && isBauabschnitt(parent.parent, parent.parent.value)) {
        return parent.parent.value;
      }
    }
  }

  return undefined;
}

function getFirstAncestorOfTypeBaugebiet(item: AbfrageTreeItem): BaugebietModel | undefined {
  if (isBaugebiet(item, item.value)) {
    return item.value;
  }

  const parent = item.parent;
  if (parent) {
    if (
      isAbfragevarianteBauleitplanverfahren(parent, parent.value) ||
      isAbfragevarianteBaugenehmigungsverfahren(parent, parent.value) ||
      isAbfragevarianteWeiteresVerfahren(parent, parent.value)
    ) {
      return getTechnicalBaugebiet(parent.value);
    } else if (isBaugebiet(parent, parent.value)) {
      return parent.value;
    }
  }

  return undefined;
}

function renumberingAbfragevarianten(
  abfragevarianten:
    | Array<AbfragevarianteBauleitplanverfahrenDto>
    | Array<AbfragevarianteBaugenehmigungsverfahrenDto>
    | Array<AbfragevarianteWeiteresVerfahrenDto>
    | undefined,
): void {
  abfragevarianten?.forEach((value, index) => {
    value.abfragevariantenNr = index + 1;
  });
}

function getAbfragevariantenForAbfrage(model: AnyAbfrageModel): AnyAbfragevarianteModel[] {
  if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren) {
    return (model as BauleitplanverfahrenModel).abfragevariantenBauleitplanverfahren ?? [];
  } else if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren) {
    return (model as BaugenehmigungsverfahrenModel).abfragevariantenBaugenehmigungsverfahren ?? [];
  } else {
    return (model as WeiteresVerfahrenModel).abfragevariantenWeiteresVerfahren ?? [];
  }
}

function mergeSachbearbeitungsvariantenIntoAbfragevarianten(model: AnyAbfrageModel): void {
  if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren) {
    const typedModel = model as BauleitplanverfahrenModel;
    typedModel.abfragevariantenBauleitplanverfahren = [
      ...(typedModel.abfragevariantenBauleitplanverfahren ?? []),
      ...(typedModel.abfragevariantenSachbearbeitungBauleitplanverfahren ?? []),
    ];
    typedModel.abfragevariantenSachbearbeitungBauleitplanverfahren = [];
    renumberingAbfragevarianten(typedModel.abfragevariantenBauleitplanverfahren);
  } else if (model.artAbfrage === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren) {
    const typedModel = model as BaugenehmigungsverfahrenModel;
    typedModel.abfragevariantenBaugenehmigungsverfahren = [
      ...(typedModel.abfragevariantenBaugenehmigungsverfahren ?? []),
      ...(typedModel.abfragevariantenSachbearbeitungBaugenehmigungsverfahren ?? []),
    ];
    typedModel.abfragevariantenSachbearbeitungBaugenehmigungsverfahren = [];
    renumberingAbfragevarianten(typedModel.abfragevariantenBaugenehmigungsverfahren);
  } else {
    const typedModel = model as WeiteresVerfahrenModel;
    typedModel.abfragevariantenWeiteresVerfahren = [
      ...(typedModel.abfragevariantenWeiteresVerfahren ?? []),
      ...(typedModel.abfragevariantenSachbearbeitungWeiteresVerfahren ?? []),
    ];
    typedModel.abfragevariantenSachbearbeitungWeiteresVerfahren = [];
    renumberingAbfragevarianten(typedModel.abfragevariantenWeiteresVerfahren);
  }
}

function selectAbfrage(): void {
  if (isBauleitplanverfahren.value) {
    selectEntity(abfrage.value, AbfrageFormType.BAULEITPLANVERFAHREN, "", AnzeigeContextAbfragevariante.UNDEFINED);
  } else if (isBaugenehmigungsverfahren.value) {
    selectEntity(abfrage.value, AbfrageFormType.BAUGENEHMIGUNGSVERFAHREN, "", AnzeigeContextAbfragevariante.UNDEFINED);
  } else if (isWeiteresVerfahren.value) {
    selectEntity(abfrage.value, AbfrageFormType.WEITERES_VERFAHREN, "", AnzeigeContextAbfragevariante.UNDEFINED);
  }
}

function selectItem(item: AbfrageTreeItem): void {
  // Da das TreeItem zu diesem Zeitpunkt noch nicht existiert, muss die ID "vorhergesagt" werden.
  selectEntity(item.value, item.type, item.id, item.context);
}

function selectCreatedEntity(
  entity: AbfrageDtoWithForm,
  type: AbfrageFormType,
  parent: AbfrageTreeItem,
  context: AnzeigeContextAbfragevariante,
): void {
  selectEntity(
    entity,
    type,
    abfrageNavigationTree.value?.generateTreeItemId(parent.id, parent.children.length) ?? "",
    context,
  );
}

function selectEntity(
  entity: AbfrageDtoWithForm,
  type: AbfrageFormType,
  itemId: string,
  context: AnzeigeContextAbfragevariante,
): void {
  anzeigeContextAbfragevariante.value = context;
  selected.value = entity;
  openForm.value = type;
  selectedTreeItemId.value = itemId;
  window.scrollTo(0, 0);
}

function isAbfragevarianteBauleitplanverfahren(
  item: AbfrageTreeItem,
  value: AbfrageDtoWithForm,
): value is AbfragevarianteBauleitplanverfahrenModel {
  return item.type === AbfrageFormType.ABFRAGEVARIANTE_BAULEITPLANVERFAHREN;
}

function isAbfragevarianteBaugenehmigungsverfahren(
  item: AbfrageTreeItem,
  value: AbfrageDtoWithForm,
): value is AbfragevarianteBaugenehmigungsverfahrenModel {
  return item.type === AbfrageFormType.ABFRAGEVARIANTE_BAUGENEHMIGUNGSVERFAHREN;
}

function isAbfragevarianteWeiteresVerfahren(
  item: AbfrageTreeItem,
  value: AbfrageDtoWithForm,
): value is AbfragevarianteWeiteresVerfahrenModel {
  return item.type === AbfrageFormType.ABFRAGEVARIANTE_WEITERES_VERFAHREN;
}

function isBauabschnitt(item: AbfrageTreeItem, value: AbfrageDtoWithForm): value is BauabschnittModel {
  return item.type === AbfrageFormType.BAUABSCHNITT;
}

function isBaugebiet(item: AbfrageTreeItem, value: AbfrageDtoWithForm): value is BaugebietModel {
  return (
    item.type === AbfrageFormType.BAUGEBIET_BAULEITPLANVERFAHREN ||
    item.type === AbfrageFormType.BAUGEBIET_BAUGENEHMIGUNGSVERFAHREN ||
    item.type === AbfrageFormType.BAUGEBIET_WEITERES_VERFAHREN
  );
}

function isBaurate(item: AbfrageTreeItem, value: AbfrageDtoWithForm): value is BaurateModel {
  return item.type === AbfrageFormType.BAURATE;
}

/**
 * Ermittelt oder erstellt bei Bedarf einen Platzhalter-Bauabschnitt für "alleinstehende" Baugebiete und -raten.
 */
function getTechnicalBauabschnitt(abfragevariante: AnyAbfragevarianteModel): BauabschnittModel | undefined {
  let bauabschnitt: BauabschnittModel | undefined;

  if (!_.isNil(abfragevariante.bauabschnitte)) {
    bauabschnitt = abfragevariante.bauabschnitte[0];
  } else {
    abfragevariante.bauabschnitte = [];
  }

  if (_.isNil(bauabschnitt)) {
    bauabschnitt = new BauabschnittModel(createTechnicalBauabschnittDto());
    abfragevariante.bauabschnitte.push(bauabschnitt);
  }

  if (bauabschnitt.technical) {
    return bauabschnitt;
  } else {
    return undefined;
  }
}

/**
 * Ermittelt oder erstellt bei Bedarf ein Platzhalter-Baugebiet für "alleinstehende" Bauraten.
 */
function getTechnicalBaugebiet(abfragevariante: AnyAbfragevarianteModel): BaugebietModel | undefined {
  const bauabschnitt = getTechnicalBauabschnitt(abfragevariante);

  if (!_.isNil(bauabschnitt)) {
    let baugebietDto = bauabschnitt.baugebiete[0];

    if (_.isNil(baugebietDto)) {
      baugebietDto = new BaugebietModel(createTechnicalBaugebietDto());
      bauabschnitt.baugebiete.push(baugebietDto);
    }

    if (baugebietDto.technical) {
      baugebietDto.realisierungVon = abfragevariante.realisierungVon!;
      return baugebietDto;
    }
  }

  return undefined;
}

/**
 * Soll nach dem Löschen von Baugebieten und -raten aufgerufen werden, um Platzhalter ohne Kinder zu beseitigen.
 */
function clearTechnicalEntities(abfragevariante: AnyAbfragevarianteModel): void {
  if (!_.isNil(abfragevariante.bauabschnitte)) {
    const bauabschnittIndex = abfragevariante.bauabschnitte.findIndex((dto) => dto.technical);

    if (bauabschnittIndex !== -1) {
      const bauabschnitt = abfragevariante.bauabschnitte[bauabschnittIndex];
      const baugebietIndex = bauabschnitt?.baugebiete.findIndex((dto) => dto.technical);

      if (baugebietIndex !== -1) {
        const baugebiet = bauabschnitt.baugebiete[baugebietIndex];
        if (baugebiet.bauraten.length === 0) {
          bauabschnitt.baugebiete.splice(baugebietIndex, 1);
        }
      }

      if (bauabschnitt.baugebiete.length === 0) {
        abfragevariante.bauabschnitte.splice(bauabschnittIndex, 1);
      }
    }
  }
}

async function abfrageUebernehmen(value: AbfrageDto): void {
  let dto: AnyAbfrageDto = undefined;

  if (isAllowedArtAbfrage(abfrage.value.artAbfrage, value.artAbfrage)) {
    if (value.artAbfrage != abfrage.value.artAbfrage) {
      try {
        dto = await convertAbfrage(value);
      } catch (error) {
        toast.error("Die Abfrage konnte nicht übernommen werden.");
        return;
      }
    }
    const copiedAbfrage = copyAbfrageOrAbfragevariante(_.isNil(dto) ? value : dto, {
      includeSachbearbeitungVarianten: true,
    }) as AnyAbfrageModel;

    mergeSachbearbeitungsvariantenIntoAbfragevarianten(copiedAbfrage);

    abfrage.value = copiedAbfrage;
    selectAbfrage();
    formChanged();
    isDataTransferDialogOpen.value = false;

    const anzahl = getAbfragevariantenForAbfrage(abfrage.value).length;
    if (anzahl > 5) {
      toast.warning(
        "Es wurden mehr als fünf Abfragevarianten übernommen. Bitte löschen Sie die überzähligen Varianten vor dem Speichern.",
        { timeout: false },
      );
    }
  }
  async function convertAbfrage(source: AnyAbfrageDto): AnyAbfrageDto | undefined {
    let target: AnyAbfrageDto = undefined;
    if (
      source.artAbfrage === AbfrageDtoArtAbfrageEnum.WeiteresVerfahren &&
      abfrage.value.artAbfrage === AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren
    ) {
      target = await wvInBlvUebernehmenById(value.id);
    } else if (
      source.artAbfrage === AbfrageDtoArtAbfrageEnum.WeiteresVerfahren &&
      abfrage.value.artAbfrage === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren
    ) {
      target = await wvInBgvUebernehmenById(value.id);
    } else if (
      source.artAbfrage === AbfrageDtoArtAbfrageEnum.Bauleitplanverfahren &&
      abfrage.value.artAbfrage === AbfrageDtoArtAbfrageEnum.Baugenehmigungsverfahren
    ) {
      target = await blvInBgvUebernehmenById(value.id);
    }
    return target;
  }
}
</script>
