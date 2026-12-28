<template>
  <q-page padding>
    <template v-if="currentSettings">
      <div class="wizard-header row items-center q-gutter-sm">
        <div ref="progressTrack" class="col liquid-host wizard-progress-track">
          <LiquidFill
            :done="isSetupDone"
            :percent="stepProgress * 100"
            :scale="0.3"
            steady
          />
        </div>
        <!-- UX-8 (full-audit-2026-09-04.md): previously only step 1 offered
             a way to cancel setup - from step 2 onward, backing all the way
             out required repeated "Back" clicks, and navigating away
             directly (nav drawer/header stay clickable throughout) skipped
             cancelSetup()'s cleanup entirely. Placed here, outside the
             q-stepper, so it stays visible across every step without
             needing its own button in every q-stepper-navigation block. -->
        <q-btn
          dense
          flat
          icon="mmm-clear"
          :label="t('cancel')"
          size="sm"
          @click="cancelSetup"
        />
      </div>
      <q-stepper v-model="step" color="primary" vertical>
        <q-step
          :done="step > 1"
          icon="mmm-ui-language"
          :name="1"
          :title="t('setupWizard.welcome')"
        >
          <p>{{ t('setupWizard.intro') }}</p>
          <p>{{ t('what-language-would-you-like-m-to-be-displayed-in') }}</p>
          <SelectInput
            v-model="currentSettings.localAppLang"
            list="appLanguages"
          />
          <!-- UX-9 (full-audit-2026-09-04.md): the Continue button below is
               disabled until localAppLang is set, but previously gave no
               indication why - just a greyed-out button. -->
          <p
            v-if="!currentSettings.localAppLang"
            class="text-caption text-dark-grey"
          >
            {{ t('setupWizard.completeRequiredFields') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn
              class="btn-tonal"
              color="primary"
              flat
              :label="t('import-profile-settings')"
              @click="importProfileSettingsForWizard"
            />
            <q-btn
              color="primary"
              :disable="!currentSettings.localAppLang"
              :label="t('continue')"
              @click="step++"
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          :done="step > 2"
          icon="mmm-lectern"
          :name="2"
          :title="t('how-will-the-app-be-used')"
        >
          <p>{{ t('what-kind-of-profile-is-this') }}</p>
          <p>{{ t('profile-type-regular') }}</p>
          <p>{{ t('profile-type-special') }}</p>
          <p>{{ t('profile-type-choose-regular') }}</p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step--" />
            <q-btn
              color="primary"
              flat
              :label="t('other')"
              @click="
                regularProfile = false;
                step++;
              "
            />
            <q-btn
              color="primary"
              :label="t('regular')"
              @click="
                regularProfile = true;
                step++;
              "
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          :done="step > 3"
          icon="mmm-rename"
          :name="3"
          :title="t('profile-name')"
        >
          <!-- This icon is from the Material Design Icons collection -->
          <p>
            {{
              t(
                'the-name-of-your-congregation-or-group-will-be-used-to-quickly-switch-between-profiles-if-ever-you-decide-create-more-than-one-in-the-future',
              )
            }}
          </p>
          <div class="q-gutter-sm row">
            <TextInput v-model="currentSettings.congregationName" />
            <q-btn
              v-if="regularProfile"
              class="btn-tonal"
              color="primary"
              flat
              icon="mmm-search"
              :label="t('congregation-lookup')"
              @click="openCongregationLookup"
            />
          </div>
          <!-- UX-9 (full-audit-2026-09-04.md) -->
          <p
            v-if="!currentSettings?.congregationName"
            class="text-caption text-dark-grey"
          >
            {{ t('setupWizard.completeRequiredFields') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step--" />
            <q-btn
              color="primary"
              :disable="!currentSettings?.congregationName"
              :label="t('continue')"
              @click="step = 5"
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          :done="step > 5"
          icon="mmm-media-language"
          :name="5"
          :title="t('lang')"
        >
          <p>{{ t('in-what-language-should-media-be-downloaded') }}</p>
          <SelectInput
            v-model="currentSettings.lang"
            :label="t('lang')"
            list="jwLanguages"
            use-input
          />
          <!-- UX-9 (full-audit-2026-09-04.md) -->
          <p v-if="!currentSettings.lang" class="text-caption text-dark-grey">
            {{ t('setupWizard.completeRequiredFields') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step = 3" />
            <q-btn
              color="primary"
              :disable="!currentSettings.lang"
              :label="t('continue')"
              @click="
                currentSettings.enableMediaDisplayButton = true;
                step = 7;
              "
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          :done="step > 7"
          icon="mmm-yeartext"
          :name="7"
          :title="
            currentLangObject?.isSignLanguage
              ? t('media-display')
              : t('yeartext')
          "
        >
          <!-- This icon is from the Material Design Icons collection -->
          <p>
            {{
              currentLangObject?.isSignLanguage
                ? t('notice-the-media-window-is-now-being-displayed')
                : t('notice-the-yeartext-is-now-being-displayed')
            }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step = 5" />
            <q-btn
              color="primary"
              :label="t('continue')"
              @click="
                step = !regularProfile ? 200 : scheduleAppliedViaLookup ? 9 : 8
              "
            />
          </q-stepper-navigation>
        </q-step>

        <q-step
          v-if="regularProfile"
          :disable="!regularProfile"
          :done="step > 8"
          icon="mmm-calendar-month"
          :name="8"
          :title="t('setupWizard.meetingDaysTimes')"
        >
          <p>
            {{
              t(
                'what-are-your-meeting-days-and-times-well-use-this-info-to-display-the-media-calendar',
              )
            }}
          </p>
          <p class="text-subtitle2">{{ t('midweek-meeting') }}</p>
          <p class="q-gutter-sm row">
            <SelectInput v-model="currentSettings.mwDay" list="days" />
            <TimeInput
              v-model="currentSettings.mwStartTime"
              :options="['meetingTime']"
            />
          </p>
          <p class="text-subtitle2">{{ t('weekend-meeting') }}</p>
          <p class="q-gutter-sm row">
            <SelectInput v-model="currentSettings.weDay" list="days" />
            <TimeInput
              v-model="currentSettings.weStartTime"
              :options="['meetingTime']"
            />
          </p>
          <!-- UX-9 (full-audit-2026-09-04.md) -->
          <p
            v-if="
              !currentSettings.mwDay ||
              !currentSettings.mwStartTime ||
              !currentSettings.weDay ||
              !currentSettings.weStartTime
            "
            class="text-caption text-dark-grey"
          >
            {{ t('setupWizard.completeRequiredFields') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step--" />
            <q-btn
              color="primary"
              :disable="
                !currentSettings.mwDay ||
                !currentSettings.mwStartTime ||
                !currentSettings.weDay ||
                !currentSettings.weStartTime
              "
              :label="t('continue')"
              @click="step++"
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          v-if="regularProfile"
          :disable="!regularProfile"
          :done="step > 9"
          icon="mmm-download"
          :name="9"
          :title="t('songbook-video-caching')"
        >
          <p class="text-subtitle1">
            {{ t('would-you-like-to-enable-songbook-video-caching') }}
          </p>
          <p>
            {{ t('this-will-speed-up-media-retrieval-for-meetings') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step--" />
            <q-btn
              flat
              :label="t('no')"
              @click="
                declineSuggestion('songbook-videos');
                step = 11;
              "
            />
            <q-btn
              color="primary"
              :label="t('yes')"
              @click="
                currentSettings.enableExtraCache = true;
                downloadSongbookVideos();
                step = 11;
              "
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          v-if="regularProfile"
          :disable="!regularProfile"
          :done="step > 11"
          icon="mmm-cloud"
          :name="11"
          :title="t('setupWizard.sharedFolderTitle')"
        >
          <p class="text-subtitle1">
            {{ t('setupWizard.sharedFolderQuestion') }}
          </p>
          <p>{{ t('setupWizard.sharedFolderIntro') }}</p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step = 9" />
            <q-btn
              flat
              :label="t('no')"
              @click="
                currentSettings.enableFolderWatcher = false;
                declineSuggestion('shared-folder');
                step = 14;
              "
            />
            <q-btn
              color="primary"
              :label="t('yes')"
              @click="
                currentSettings.enableFolderWatcher = true;
                step = 12;
              "
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          v-if="regularProfile && currentSettings.enableFolderWatcher"
          :disable="!regularProfile || !currentSettings.enableFolderWatcher"
          :done="step > 12"
          icon="mmm-folder-open"
          :name="12"
          :title="t('setupWizard.chooseSharedFolderTitle')"
        >
          <p>{{ t('setupWizard.chooseSharedFolder') }}</p>
          <p>{{ t('setupWizard.chooseSharedFolderTip') }}</p>
          <FolderInput
            :model-value="currentSettings.folderToWatch"
            @update:model-value="currentSettings.folderToWatch = $event ?? ''"
          />
          <p
            v-if="currentSettings.folderToWatch"
            class="q-mt-sm text-caption text-dark-grey wizard-folder-path"
          >
            {{ currentSettings.folderToWatch }}
          </p>
          <!-- UX-9 (full-audit-2026-09-04.md) -->
          <p v-else class="q-mt-sm text-caption text-dark-grey">
            {{ t('setupWizard.completeRequiredFields') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step = 11" />
            <q-btn
              color="primary"
              :disable="!currentSettings.folderToWatch"
              :label="t('continue')"
              @click="step = 13"
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          v-if="regularProfile && currentSettings.enableFolderWatcher"
          :disable="!regularProfile || !currentSettings.enableFolderWatcher"
          :done="step > 13"
          icon="mmm-info"
          :name="13"
          :title="t('setupWizard.sharedFolderHowItWorksTitle')"
        >
          <p>{{ t('setupWizard.sharedFolderHowItWorks') }}</p>
          <div class="q-mb-md wizard-folder-example">
            <div class="items-center no-wrap row">
              <q-icon class="q-mr-sm" name="mmm-folder-open" size="sm" />
              {{ sharedFolderName }}
            </div>
            <div
              v-for="folder in exampleMeetingFolders"
              :key="folder.name"
              class="items-center no-wrap q-pl-lg row"
            >
              <q-icon class="q-mr-sm" name="mmm-folder-open" size="sm" />
              <span class="text-weight-medium">{{ folder.name }}</span>
              <span class="q-ml-sm text-dark-grey">{{ folder.label }}</span>
            </div>
          </div>
          <p>{{ t('setupWizard.sharedFolderAddFiles') }}</p>
          <p>{{ t('setupWizard.sharedFolderOtherDays') }}</p>
          <p>{{ t('setupWizard.sharedFolderOfflineTip') }}</p>
          <q-toggle
            v-model="currentSettings.deletePastWatchedFolders"
            checked-icon="mmm-check"
            color="primary"
            :label="t('deletePastWatchedFolders')"
          />
          <p class="text-caption text-dark-grey">
            {{ t('deletePastWatchedFolders-explain') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step = 12" />
            <q-btn color="primary" :label="t('continue')" @click="step = 14" />
          </q-stepper-navigation>
        </q-step>
        <q-step
          v-if="regularProfile"
          :disable="!regularProfile"
          :done="step > 14"
          icon="mmm-almost-done"
          :name="14"
          :title="t('almost-done')"
        >
          <p>
            {{
              t(
                'well-start-fetching-media-while-we-wrap-up-with-our-initial-setup',
              )
            }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn
              flat
              :label="t('back')"
              @click="step = currentSettings.enableFolderWatcher ? 13 : 11"
            />
            <q-btn
              color="primary"
              :label="t('continue')"
              @click="
                fetchMedia();
                step = 200;
              "
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          :done="step > 103"
          icon="mmm-obs-studio"
          :name="103"
          :title="t('obsEnable')"
        >
          <p class="text-subtitle1">
            {{ t('does-your-kingdom-hall-use-a-program-called-obs-studio') }}
          </p>
          <p>
            {{
              t(
                'obs-studio-is-a-free-app-used-to-manage-camera-and-video-feeds-in-many-kingdom-halls',
              )
            }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step = 200" />
            <q-btn
              flat
              :label="t('no')"
              @click="
                obsUsed = false;
                declineSuggestion('obs');
                step = 300;
              "
            />
            <q-btn
              color="primary"
              :label="t('yes')"
              @click="
                obsUsed = true;
                step++;
              "
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          v-if="step >= 200"
          :done="step > 200"
          icon="mmm-integrations"
          :name="200"
          :title="
            zoomManagerAvailable ? t('zoomMeetingManager') : t('zoomEnable')
          "
        >
          <p class="text-subtitle1">
            {{ t('would-you-like-to-integrate-zoom') }}
            <q-badge v-if="zoomManagerAvailable" align="top" class="q-ml-xs">
              {{ t('beta') }}
            </q-badge>
          </p>
          <template v-if="zoomManagerAvailable">
            <p>{{ t('setup-wizard-zoom-manager-explain') }}</p>
            <p>{{ t('zoom-setup-requirements') }}</p>
          </template>
          <p v-else>
            {{ t('zoom-integration-explain') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn
              flat
              :label="t('back')"
              @click="step = regularProfile ? 14 : 7"
            />
            <q-btn
              flat
              :label="t('no')"
              @click="
                setZoomChosen(false);
                declineSuggestion('zoom');
                step = 103;
              "
            />
            <q-btn
              color="primary"
              :label="t('yes')"
              @click="
                setZoomChosen(true);
                step = 201;
              "
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          v-if="step >= 201 && zoomManagerAvailable && zoomChosen"
          :done="step > 201"
          icon="mmm-integrations"
          :name="201"
          :title="t('zoom-setup-title')"
        >
          <p>{{ t('setup-wizard-zoom-manager-setup-explain') }}</p>
          <p v-if="zoomManagerReady" class="text-notice-positive">
            <q-icon class="q-mr-xs" name="mmm-check" />
            {{ t('setup-wizard-zoom-manager-ready') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step = 200" />
            <q-btn
              class="btn-tonal"
              color="primary"
              flat
              :label="t('zoom-setup-open')"
              @click="openZoomSetupAssistant"
            />
            <q-btn
              color="primary"
              :label="
                zoomManagerReady
                  ? t('continue')
                  : t('setup-wizard-zoom-manager-later')
              "
              @click="step = 300"
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          v-if="step >= 201 && !zoomManagerAvailable && zoomChosen"
          :disable="!currentSettings?.zoomEnable"
          :done="step > 201"
          icon="mmm-integrations"
          :name="201"
          :title="t('zoomScreenShareShortcut')"
        >
          <p>{{ t('zoomScreenShareShortcut-explain') }}</p>
          <ShortcutInput
            v-model="currentSettings.zoomScreenShareShortcut"
            :dialog-id="'setup-wizard-zoom-shortcut'"
            shortcut-name="zoomScreenShareShortcut"
          />
          <!-- UX-9 (full-audit-2026-09-04.md) -->
          <p
            v-if="!currentSettings?.zoomScreenShareShortcut"
            class="text-caption text-dark-grey"
          >
            {{ t('setupWizard.completeRequiredFields') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step = 200" />
            <q-btn
              color="primary"
              :disable="!currentSettings?.zoomScreenShareShortcut"
              :label="t('continue')"
              @click="step = 300"
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          v-if="obsUsed"
          :disable="!obsUsed"
          :done="step > 104"
          icon="mmm-obs-studio"
          :name="104"
          :title="t('obs-studio-integration')"
        >
          <p class="text-subtitle1">
            {{ t('would-you-like-to-integrate-m-with-obs-studio') }}
          </p>
          <p>
            {{
              t(
                'doing-so-will-greatly-simplify-and-facilitate-sharing-media-during-hybrid-meetings',
              )
            }}
          </p>
          <p>
            {{
              t(
                'configure-the-websocket-plugin-in-obs-studio-the-virtual-camera-plugin-is-also-required-so-make-sure-its-installed-and-configured-as-well',
              )
            }}
          </p>
          <p v-if="zoomSharesMedia" class="text-notice-info">
            {{ t('setup-wizard-obs-replaces-zoom-sharing') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step--" />
            <q-btn
              flat
              :label="t('no')"
              @click="
                obsIntegrate = false;
                declineSuggestion('obs');
                step = 300;
              "
            />
            <q-btn
              color="primary"
              :label="t('yes')"
              @click="
                obsIntegrate = true;
                step++;
              "
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          v-if="obsUsed && obsIntegrate"
          :disable="!obsUsed || !obsIntegrate"
          :done="step > 105"
          icon="mmm-obs-password"
          :name="105"
          :title="t('obs-studio-port-and-password')"
        >
          <p>
            {{
              t(
                'enter-the-port-and-password-configured-in-obs-studios-websocket-plugin',
              )
            }}
          </p>
          <TextInput
            v-model="currentSettings.obsPort"
            :actions="['obsConnect']"
            class="q-mb-md"
            :label="t('obsPort')"
          />
          <TextInput
            v-model="currentSettings.obsPassword"
            :actions="['obsConnect']"
            :label="t('obsPassword')"
          />
          <NoticeBanner
            v-if="obsMessage"
            class="q-mt-md"
            :loading="obsConnectionState === 'connecting'"
            :type="obsConnectionBannerType"
          >
            {{ t(obsConnectionBannerTextKey) }}
          </NoticeBanner>
          <!-- UX-9 (full-audit-2026-09-04.md) -->
          <p
            v-if="!currentSettings.obsPort || !currentSettings.obsPassword"
            class="text-caption text-dark-grey"
          >
            {{ t('setupWizard.completeRequiredFields') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step--" />
            <q-btn
              color="primary"
              :disable="
                !currentSettings.obsPort || !currentSettings.obsPassword
              "
              :label="t('continue')"
              @click="step++"
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          v-if="obsUsed && obsIntegrate"
          :disable="!obsUsed || !obsIntegrate"
          :done="step > 106"
          icon="mmm-lectern"
          :name="106"
          :title="t('obs-studio-stage-scene')"
        >
          <p class="text-subtitle1">
            {{ t('configure-a-scene-in-obs-studio-to-show-a-stage-wide-shot') }}
          </p>
          <p>{{ t('once-the-scene-has-been-created-select-it-here') }}</p>
          <SelectInput
            v-model="currentSettings.obsCameraScene"
            list="obsScenes"
          />
          <!-- UX-9 (full-audit-2026-09-04.md) -->
          <p
            v-if="!currentSettings.obsCameraScene"
            class="text-caption text-dark-grey"
          >
            {{ t('setupWizard.completeRequiredFields') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step--" />
            <q-btn
              color="primary"
              :disable="!currentSettings.obsCameraScene"
              :label="t('continue')"
              @click="step++"
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          v-if="obsUsed && obsIntegrate"
          :disable="!obsUsed || !obsIntegrate"
          :done="step > 107"
          icon="mmm-media"
          :name="107"
          :title="t('obs-studio-media-scene')"
        >
          <p class="text-subtitle1">
            {{
              t('configure-a-scene-in-obs-studio-to-capture-the-media-window')
            }}
          </p>
          <p>{{ t('once-the-scene-has-been-created-select-it-here') }}</p>
          <SelectInput
            v-model="currentSettings.obsMediaScene"
            list="obsAllScenes"
          />
          <!-- UX-9 (full-audit-2026-09-04.md) -->
          <p
            v-if="!currentSettings.obsMediaScene"
            class="text-caption text-dark-grey"
          >
            {{ t('setupWizard.completeRequiredFields') }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn flat :label="t('back')" @click="step--" />
            <q-btn
              color="primary"
              :disable="!currentSettings.obsMediaScene"
              :label="t('continue')"
              @click="step = 300"
            />
          </q-stepper-navigation>
        </q-step>
        <q-step
          :done="step > 300"
          icon="mmm-congratulations"
          :name="300"
          :title="t('congratulations')"
        >
          <p class="text-subtitle1">{{ t('m-is-now-ready-to-be-used') }}</p>
          <p>
            {{
              t(
                'feel-free-to-browse-around-the-other-available-options-or-if-you-prefer-you-can-head-right-to-the-media-playback-screen-and-start-using-it-to-display-media',
              )
            }}
          </p>
          <q-stepper-navigation class="q-gutter-sm">
            <q-btn
              color="negative"
              flat
              :label="t('start-over')"
              @click="step = 1"
            />
            <q-btn
              color="primary"
              flat
              :label="t('settings')"
              @click="goToPage('/settings')"
            />
            <q-btn
              color="primary"
              :label="t('media-playback')"
              @click="finishSetup"
            />
          </q-stepper-navigation>
        </q-step>
      </q-stepper>
    </template>

    <!-- Congregation Lookup Dialog -->
    <DialogCongregationLookup
      v-model="showCongregationLookup"
      :dialog-id="'setup-wizard-congregation-lookup'"
      @applied="scheduleAppliedViaLookup = true"
    />

    <ConfirmDialog
      v-model="abandonSetupConfirmOpen"
      dialog-id="setup-wizard-abandon-confirm"
      icon="mmm-warning"
      icon-color="warning"
      :message="t('setup-wizard-abandon-confirm-message')"
      persistent
      :title="t('confirm')"
      @cancel="cancelAbandonSetup"
      @confirm="confirmAbandonSetup"
    />

    <ConfettiBurst ref="confetti" />
  </q-page>
</template>

<script setup lang="ts">
import type { FeatureNudgeId, NoticeType } from 'src/types';

import { watchImmediate } from '@vueuse/core';
import ConfirmDialog from 'components/dialog/ConfirmDialog.vue';
import DialogCongregationLookup from 'components/dialog/DialogCongregationLookup.vue';
import FolderInput from 'components/form-inputs/FolderInput.vue';
import SelectInput from 'components/form-inputs/SelectInput.vue';
import ShortcutInput from 'components/form-inputs/ShortcutInput.vue';
import TextInput from 'components/form-inputs/TextInput.vue';
import TimeInput from 'components/form-inputs/TimeInput.vue';
import ConfettiBurst from 'components/ui/ConfettiBurst.vue';
import LiquidFill from 'components/ui/LiquidFill.vue';
import NoticeBanner from 'components/ui/NoticeBanner.vue';
import { storeToRefs } from 'pinia';
import { useMeta } from 'quasar';
import { useLocale } from 'src/composables/useLocale';
import { useScreenClaim } from 'src/composables/useScreenClaim';
import { ZOOM_HELPER_PLATFORMS } from 'src/constants/zoom';
import { removeCongregationCache } from 'src/helpers/cleanup';
import { isMeetingDay } from 'src/helpers/date';
import { errorCatcher } from 'src/helpers/error-catcher';
import { markSetUpThisSession } from 'src/helpers/feature-nudges';
import { getRendererPlatform } from 'src/helpers/fs';
import { downloadSongbookVideos, fetchMedia } from 'src/helpers/jw-media';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { pageProfile } from 'src/helpers/setup-wizard';
import { matchSystemLocale } from 'src/helpers/system-locale';
import { localeOptions } from 'src/i18n';
import { getDatedFolderName } from 'src/shared/dated-folders';
import { addToDate, formatDate, getLocalDate } from 'src/utils/date';
import { isMediaSplitOptionOn } from 'src/utils/media-sharing';
import { importProfileSettingsFromFile } from 'src/utils/profile-settings';
import { areZoomButtonsLearned } from 'src/utils/zoom';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { useObsStateStore } from 'stores/obs-state';
import { computed, nextTick, onMounted, ref, useTemplateRef, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { onBeforeRouteLeave, onBeforeRouteUpdate, useRouter } from 'vue-router';

const { t } = useI18n();
useMeta({ title: t('setup-wizard') });

const currentState = useCurrentStateStore();
const {
  congregationSwitcherOpen,
  currentCongregation,
  currentLangObject,
  currentSettings,
  online,
} = storeToRefs(currentState);

// The profile this wizard sets up. The profile picker (in the side menu) can
// switch to another profile while the wizard is open, before it navigates
// away: abandoning the setup then still deletes this one, never the profile
// switched to.
const setupCongregationId = currentCongregation.value;
const setupProfileId = () => setupCongregationId || currentCongregation.value;

// Nothing that opens on its own should get in the way of the setup (see the
// attention store).
useScreenClaim('setup-wizard');

// UX-7 (full-audit-2026-09-04.md): the port/password step previously gated
// "Continue" only on both fields being non-empty, not on an actual
// successful connection - the only feedback was ObsStatus.vue's small
// color-coded footer button, easy to miss on first-time setup. Gated on
// obsMessage (not just obsConnectionState) being set, since it starts empty
// until a connection attempt has actually happened - a user who's typed
// nothing yet shouldn't see an alarming red banner.
const { obsConnectionState, obsMessage } = storeToRefs(useObsStateStore());
const obsConnectionBannerType = computed((): NoticeType => {
  if (obsConnectionState.value === 'connected') return 'positive';
  if (obsConnectionState.value === 'connecting') return 'info';
  return 'negative';
});
const obsConnectionBannerTextKey = computed(() => {
  if (obsConnectionState.value === 'connected') return 'obs.connected';
  if (obsConnectionState.value === 'connecting') return 'obs.connecting';
  return 'obs-studio-setup-connection-failed';
});

const congregationSettings = useCongregationSettingsStore();
const { deleteCongregation } = congregationSettings;

const regularProfile = ref(false);
const scheduleAppliedViaLookup = ref(false);

const obsUsed = ref(false);
const obsIntegrate = ref(false);

const jwStore = useJwStore();
const { updateYeartext } = jwStore;
const router = useRouter();

const { basename, getLocales } = globalThis.electronApi;
const { dateLocale } = useLocale();

if (currentSettings.value) {
  currentSettings.value.autoStartMusic = true;
}

const importProfileSettingsForWizard = async () => {
  try {
    if (!currentSettings.value) return;

    const importedSettings = await importProfileSettingsFromFile();
    if (!importedSettings) return;

    Object.assign(currentSettings.value, importedSettings);
    regularProfile.value = !importedSettings.disableMediaFetching;
    obsUsed.value = importedSettings.obsEnable;
    obsIntegrate.value = importedSettings.obsEnable;
    step.value = 300;

    createTemporaryNotification({
      message: t('profile-settings-imported'),
      type: 'positive',
    });
  } catch (error) {
    errorCatcher(error);
    createTemporaryNotification({
      message: t('profile-settings-import-failed'),
      type: 'negative',
    });
  }
};

const loadSystemLocale = async () => {
  try {
    const match = matchSystemLocale(
      await getLocales(),
      localeOptions.map((l) => l.value),
    );

    if (match && currentSettings.value) {
      currentSettings.value.localAppLang = match;
    }
  } catch (e) {
    errorCatcher(e);
  }
};

onMounted(() => {
  void loadSystemLocale();
  // No feature suggestion right after setting up: this wizard asks about them
  if (currentCongregation.value)
    markSetUpThisSession(currentCongregation.value);
});

/** A "No" here counts as declining that feature's later suggestion. */
const declineSuggestion = (nudgeId: FeatureNudgeId) => {
  if (!currentCongregation.value) return;
  congregationSettings.recordFeatureNudgeResponse(
    currentCongregation.value,
    nudgeId,
    'declined',
  );
};

const goToPage = (path: string) => {
  router.push({ path }).catch((error: unknown) => {
    errorCatcher(error, { contexts: { fn: { name: 'goToPage', path } } });
  });
};

// Shared by the explicit Cancel button and the route-leave guard below -
// each caller handles navigation/cache-removal timing itself (the button
// fires goToPage before awaiting cache removal; the guard lets the
// already-in-flight navigation go on without waiting for it).
const resetAfterCancelingSetup = (congId: string) => {
  deleteCongregation(congId);
  currentCongregation.value = '';
  currentState.openCongregationSwitcher();
};

// UX-8 follow-up (full-audit backlog): guards against the route-leave
// handler below re-prompting for a cancellation the user already just
// confirmed by clicking the Cancel button itself.
let isPerformingCancelCleanup = false;

const cancelSetup = async () => {
  isPerformingCancelCleanup = true;
  const congId = setupProfileId();
  resetAfterCancelingSetup(congId);
  goToPage('/media-calendar');
  await removeCongregationCache(congId);
  isPerformingCancelCleanup = false;
};

// UX-8 follow-up (full-audit backlog): the Cancel button (above) only
// covered clicking it directly - the nav drawer/header stay clickable
// throughout the wizard, so navigating away that way skipped cancelSetup()'s
// cleanup entirely and could leave a half-configured congregation profile
// indefinitely. This intercepts any route change away from the wizard.
const abandonSetupConfirmOpen = ref(false);
let resolveAbandonSetupConfirm: ((confirmed: boolean) => void) | null = null;

const confirmAbandonSetup = () => {
  abandonSetupConfirmOpen.value = false;
  resolveAbandonSetupConfirm?.(true);
  resolveAbandonSetupConfirm = null;
};

const cancelAbandonSetup = () => {
  abandonSetupConfirmOpen.value = false;
  resolveAbandonSetupConfirm?.(false);
  resolveAbandonSetupConfirm = null;
};

/** Whether the navigation may leave this setup, once the user is asked. */
const confirmLeavingSetup = async (): Promise<boolean> => {
  // Already handled by the explicit Cancel button's own cleanup - don't
  // re-prompt for the navigation that button itself triggers. Also skip
  // once setup has essentially completed (the final "congratulations" step)
  // - leaving from there is finishing, not abandoning.
  if (isPerformingCancelCleanup || step.value === FINAL_STEP) return true;

  const congId = setupProfileId();
  // Leaving through the profile picker: it has already switched to the
  // profile chosen, and stays above everything until this navigation is
  // over, which would hide the question. It closes first.
  const switchedProfile = currentCongregation.value !== congId;
  if (switchedProfile) congregationSwitcherOpen.value = false;

  abandonSetupConfirmOpen.value = true;
  const confirmed = await new Promise<boolean>((resolve) => {
    resolveAbandonSetupConfirm = resolve;
  });

  if (!confirmed) {
    // Back to the setup, on the profile it sets up.
    if (switchedProfile) await currentState.setCongregation(congId);
    return false;
  }

  if (switchedProfile) {
    // The profile switched to stays open.
    deleteCongregation(congId);
  } else {
    resetAfterCancelingSetup(congId);
  }
  // The navigation doesn't wait for the files.
  void removeCongregationCache(congId);
  return true;
};

onBeforeRouteLeave(confirmLeavingSetup);

// The profile picker opens the wizard for another profile (one it has just
// created, or one whose setup was left unfinished) at another address, where
// the main layout shows a new wizard for it (see PageView.vue): this one's
// setup is left, as when leaving the page.
onBeforeRouteUpdate((to, from) =>
  pageProfile(to) === pageProfile(from) ? true : confirmLeavingSetup(),
);

const step = ref(1);
/** The "M³ is now ready to be used" step, reached once the setup is done. */
const FINAL_STEP = 300;

/** Media playback needs every required setting, like the side menu's link. */
const finishSetup = () => {
  goToPage(
    currentState.invalidSettings(setupProfileId())
      ? '/settings'
      : '/media-calendar',
  );
};

// The Zoom Meeting Manager (Windows and macOS) is offered in place of the older
// Zoom integration, which only sends a screen-sharing keyboard shortcut.
const zoomManagerAvailable = ZOOM_HELPER_PLATFORMS.has(getRendererPlatform());

/** Whether the user answered "yes" to Zoom (in whichever form it's offered). */
const zoomChosen = computed(() =>
  zoomManagerAvailable
    ? !!currentSettings.value?.zoomMeetingManagerEnable
    : !!currentSettings.value?.zoomEnable,
);

const setZoomChosen = (chosen: boolean) => {
  if (!currentSettings.value) return;
  if (zoomManagerAvailable) {
    currentSettings.value.zoomMeetingManagerEnable = chosen;
    // The two Zoom integrations exclude each other.
    if (chosen) currentSettings.value.zoomEnable = false;
  } else {
    currentSettings.value.zoomEnable = chosen;
  }
};

/**
 * Whether Zoom is set to share the media window, which OBS Studio would
 * replace - not when images go via OBS Studio and other media via Zoom.
 */
const zoomSharesMedia = computed(
  () =>
    !isMediaSplitOptionOn(currentSettings.value) &&
    (!!currentSettings.value?.zoomEnable ||
      (!!currentSettings.value?.zoomMeetingManagerEnable &&
        !!currentSettings.value.zoomMeetingManagerAutomateMediaSharing)),
);

/** Whether the Zoom setup assistant has learned what it needs from Zoom. */
const zoomManagerReady = computed(() =>
  areZoomButtonsLearned(currentSettings.value),
);

const openZoomSetupAssistant = () => {
  // Shown by MainLayout, over the wizard.
  globalThis.dispatchEvent(new CustomEvent('openZoomSetupAssistant'));
};

// The wizard branches a lot (regular vs. special profile, OBS, Zoom, sign
// language...), so there's no single "step 7 of 12" that's true for every
// session. Rather than compute the exact reachable path (which would also
// need to react to earlier answers changing), this is every step name in
// the order it's reached - a reasonable, generally-forward-moving progress
// indicator - unlike a flat superset of every possible step, this only
// counts the steps actually reachable given the answers given so far, so it
// no longer jumps non-monotonically when a branch is skipped (e.g. a
// special profile skipping 8-14, or Zoom being enabled and skipping OBS
// entirely). Mirrors the exact branch conditions the q-step v-ifs and their
// own navigation buttons use below: regularProfile gates 8-14, with the
// shared folder's 12/13 only offered when it's wanted (step 11); from step
// 200 "yes" jumps straight to 201 then 300 (OBS is only offered if Zoom is
// declined - see step 200's "no" button); obsUsed/obsIntegrate gate 104 and
// 105-107. Before a branching question has actually been answered, this
// falls back to whatever that setting is currently persisted as (e.g. a
// previous run's answer) as a reasonable best-guess default - the total
// simply adjusts (and the bar's implied position shifts accordingly) once
// the user actually answers it, same as any progress estimate over a
// branching flow.
const reachableStepNames = computed(() => {
  const names = [1, 2, 3, 5, 7];
  if (regularProfile.value) {
    // Step 7's own continue button skips straight to 9 when the schedule
    // was already applied via the congregation lookup dialog (see its
    // @click above) - step 8 (meeting days/times) never gets shown in that
    // case, so it must be excluded here too or the bar jumps by 2 steps
    // instead of 1 when that branch is taken.
    if (!scheduleAppliedViaLookup.value) names.push(8);
    names.push(9, 11);
    if (currentSettings.value?.enableFolderWatcher) names.push(12, 13);
    names.push(14);
  }
  names.push(200);
  if (zoomChosen.value) {
    names.push(201);
  } else {
    names.push(103);
    if (obsUsed.value) {
      names.push(104);
      if (obsIntegrate.value) names.push(105, 106, 107);
    }
  }
  names.push(300);
  return names;
});
const stepProgress = computed(() => {
  const names = reachableStepNames.value;
  const index = names.indexOf(step.value);
  return index === -1 ? 0 : index / (names.length - 1);
});

// The last step: M³ is ready, which is worth a little celebration.
const isSetupDone = computed(() => stepProgress.value >= 1);
const progressTrack = useTemplateRef<HTMLElement>('progressTrack');
const confetti = useTemplateRef<InstanceType<typeof ConfettiBurst>>('confetti');

const celebrateSetup = () => {
  const track = progressTrack.value?.getBoundingClientRect();
  if (!track) return;
  confetti.value?.burst(track.right - 24, track.top);
};

const sharedFolderName = computed(() =>
  currentSettings.value?.folderToWatch
    ? basename(currentSettings.value.folderToWatch)
    : '',
);

// The dated folders M³ will create for the next two meetings, so the
// "how it works" step can show what the shared folder is going to look like.
const exampleMeetingFolders = computed(() => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const meetingDates = Array.from({ length: 14 }, (_, day) =>
    addToDate(today, { day }),
  )
    .filter((date) => isMeetingDay(date))
    .slice(0, 2);
  if (!meetingDates.length) meetingDates.push(today);

  return meetingDates.map((date) => ({
    label: getLocalDate(
      date,
      dateLocale.value,
      currentSettings.value?.localDateFormat,
    ),
    name: getDatedFolderName(
      formatDate(date, 'YYYY-MM-DD'),
      dateLocale.value.days,
    ),
  }));
});

const showCongregationLookup = ref(false);

const openCongregationLookup = () => {
  showCongregationLookup.value = true;
};

watch(isSetupDone, (isDone) => {
  if (isDone) celebrateSetup();
});

// Until its last step, the profile is still to be set up: if the app closes
// meanwhile (which skips the leave guard above), opening the profile again
// comes back here.
watchImmediate(step, (current) => {
  congregationSettings.setSetupUnfinished(
    setupProfileId(),
    current !== FINAL_STEP,
  );
});

watch(step, () => {
  void nextTick(() => {
    const activeTab = document.querySelector('.q-stepper__tab--active');
    const parentStep = activeTab?.closest('.q-stepper__step');

    if (parentStep) {
      parentStep.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
});

watch(
  () => obsIntegrate.value,
  (newObsIntegrate) => {
    if (newObsIntegrate && obsUsed.value && currentSettings.value) {
      currentSettings.value.obsEnable = true;
    }
  },
);

watch(
  () => currentSettings.value?.obsMediaScene,
  (mediaScene) => {
    if (!mediaScene || !currentSettings.value) return;
    // With a media scene, OBS Studio shows the media in Zoom, so Zoom
    // mustn't share it too (see obsMediaScene's disableWhen) - unless images
    // go via OBS Studio and other media via Zoom.
    if (isMediaSplitOptionOn(currentSettings.value)) return;
    currentSettings.value.zoomEnable = false;
    currentSettings.value.zoomMeetingManagerAutomateMediaSharing = false;
  },
);

watch(
  [
    () => currentSettings.value?.lang,
    () => currentSettings?.value?.langFallback,
  ],
  () =>
    updateYeartext({
      isSignLanguage: currentLangObject.value?.isSignLanguage,
      lang: currentSettings.value?.lang,
      langFallback: currentSettings.value?.langFallback,
      online: online.value,
    }),
);

watchImmediate(
  () => regularProfile.value,
  (newRegularProfile) => {
    if (currentSettings.value)
      currentSettings.value.disableMediaFetching = !newRegularProfile;
  },
);
</script>

<style scoped>
/* A small tube that fills, and sloshes, a step at a time. */
.wizard-progress-track {
  --liquid-back: rgba(112, 164, 255, 0.55);
  --liquid-back-done: rgba(33, 186, 69, 0.5);
  --liquid-bubble: rgba(255, 255, 255, 0.85);
  --liquid-front: var(--q-primary);
  --liquid-front-done: var(--q-positive);

  background: rgba(128, 128, 128, 0.22);
  border-radius: 5px;
  height: 10px;
  margin: 0 0 1em;
  width: 100%;
}

/* One question per screen: only the active step's header is shown at all -
   Quasar's vertical stepper otherwise always renders every step's header in
   a single always-expanded list, which reads as a long checklist rather
   than a focused wizard, especially with over a dozen branching steps. None of the
   step/jump logic (`step` model, `:name`/`v-if` branching) changes - this is
   a pure presentation change on top of it, and the progress bar above takes
   over signaling "how far along" instead of the visible list of steps. */
:deep(.q-stepper__tab:not(.q-stepper__tab--active)) {
  display: none;
}

/* With neighboring tabs hidden, the connector line segments Quasar draws
   between consecutive dots would otherwise dangle toward a now-zero-size
   neighbor - the progress bar above already communicates sequence, so drop
   these entirely rather than leave a stray line fragment. */
:deep(.q-stepper__dot::before),
:deep(.q-stepper__dot::after) {
  display: none;
}

.wizard-folder-path {
  word-break: break-all;
}

.wizard-folder-example {
  background: rgba(128, 128, 128, 0.08);
  border-radius: 6px;
  display: inline-flex;
  flex-direction: column;
  gap: 4px;
  max-width: 100%;
  padding: 8px 12px;
}

:deep(.q-stepper__tab--active .q-stepper__title) {
  font-weight: 650;
}

/* Quasar's own step transition (`animated` prop) is an accordion-style
   collapse/expand of each step's content in place, which reads as an
   inelegant "morph" now that only one step is ever visible at a time -
   dropped in favor of a plain fade+scale entrance on whichever step just
   became active. There's no matching exit animation for the outgoing step
   (Quasar removes it from the DOM immediately, before any transition could
   run) - only the incoming step animates. */
@media (prefers-reduced-motion: no-preference) {
  :deep(.q-stepper__step-content) {
    animation: wizard-step-enter 260ms ease-out;
  }

  /* The header (icon + title) toggles via the display:none rule above
     rather than unmounting, but a display:none -> displayed transition
     still restarts a CSS animation same as a fresh insertion would - so
     this fires every time a step becomes active, same as the body, instead
     of the title just snapping in on its own. */
  :deep(.q-stepper__tab--active) {
    animation: wizard-step-enter 260ms ease-out;
  }
}

@keyframes wizard-step-enter {
  from {
    opacity: 0;
    transform: scale(0.97);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
