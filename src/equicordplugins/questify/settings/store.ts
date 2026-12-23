/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings, PlainSettings, SettingsStore } from "@api/Settings";
import ErrorBoundary from "@components/ErrorBoundary";
import { t } from "@utils/lammaCordI18n";
import { OptionType } from "@utils/types";

import { QuestButtonSetting } from "../components/questButtonSettings";
import { QuestFeaturesSetting } from "../components/questFeaturesSetting";
import { QuestNotificationsSetting } from "../components/questNotificationsSetting";
import { QuestRelevancySetting } from "../components/questRelevancySetting";
import { QuestTilesSetting } from "../components/questTilesSetting";
import { ReorderQuestsSetting } from "../components/reorderQuestsSetting";
import { SettingsSearch } from "../components/settingsSearch";
import { allQuestRewardTypes, allQuestTaskTypes, autoCompleteQuestTaskTypes, defaultAcknowledgedNotices, defaultAllowChangingDangerousSettings, defaultAutoCompleteQuestCombinations, defaultAutoCompleteQuests, defaultAutoCompleteQuestsSimultaneously, defaultAutoEnrollQuests, defaultClaimedSubsort, defaultCompleteVideoQuestsQuicker, defaultDisableAccountPanelPromo, defaultDisableAccountPanelQuestProgress, defaultDisableFriendsListPromo, defaultDisableMembersListPromo, defaultDisableOrbsAndQuestsBadges, defaultDisableQuestsEverything, defaultDisableSponsoredBanner, defaultExpiredSubsort, defaultHiddenQuestCombinations, defaultHiddenQuestStatuses, defaultHiddenQuestTerms, defaultHideNonAutoCompletableQuests, defaultIgnoredQuestIDs, defaultIgnoredSubsort, defaultIsOnQuestsPage, defaultLastQuestPageFilters, defaultLastQuestPageSort, defaultLeftClickAction, defaultMakeMobileVideoQuestsDesktopCompatible, defaultMiddleClickAction, defaultNewExcludedQuestAlertSound, defaultNewExcludedQuestAlertVolume, defaultNewQuestAlertSound, defaultNewQuestAlertVolume, defaultNotifyOnNewExcludedQuests, defaultNotifyOnNewQuests, defaultNotifyOnQuestComplete, defaultPreventNotificationCombinations, defaultPreventNotificationTerms, defaultPreventVideoQuestsPausing, defaultQuestButtonBadgeColor, defaultQuestButtonBadgeCount, defaultQuestButtonDisplay, defaultQuestButtonIndicator, defaultQuestCompletedAlertSound, defaultQuestCompletedAlertVolume, defaultQuestFetchInterval, defaultQuestOrder, defaultQuestTileClaimedColorSetting, defaultQuestTileExpiredColorSetting, defaultQuestTileGradient, defaultQuestTileIgnoredColorSetting, defaultQuestTilePreload, defaultQuestTileUnclaimedColorSetting, defaultRememberQuestPageFilters, defaultRememberQuestPageSort, defaultResumeInterruptedQuests, defaultResumeQuestIDs, defaultRightClickAction, defaultStaggerSequentialAutoCompletes, defaultUnclaimedSubsort, getQuestCombinationKey, type QuestButtonAction, type QuestButtonDisplayMode, type QuestButtonIndicatorMode, type QuestCombinationKey, type QuestOrderStatus } from "./def";

const MIGRATION_TARGET = 2;

if (PlainSettings.plugins.Questify) {
    let currentSettings = PlainSettings.plugins.Questify;
    const initialMigrationVersion = currentSettings.migrationVersion;
    let migrationVersion = initialMigrationVersion ?? 0;

    // 0 -> 1: Reset Settings
    if (migrationVersion === 0) {
        currentSettings = { enabled: currentSettings.enabled, migrationVersion: 1 };
        PlainSettings.plugins.Questify = currentSettings;
        migrationVersion = 1;
    }

    // 1 -> 2: Migrate included reward/task maps to combination lists
    if (migrationVersion === 1) {
        const oldIncludedTypes = currentSettings.questButtonIncludedTypes && typeof currentSettings.questButtonIncludedTypes === "object"
            ? currentSettings.questButtonIncludedTypes as Record<string | number, unknown>
            : null;
        const oldAutoCompleteTypes = currentSettings.autoCompleteQuestTypes && typeof currentSettings.autoCompleteQuestTypes === "object"
            ? currentSettings.autoCompleteQuestTypes as Record<string, unknown>
            : null;

        if (oldIncludedTypes) {
            const excludedCombinations: QuestCombinationKey[] = [];

            for (const rewardType of allQuestRewardTypes) {
                const rewardIncluded = oldIncludedTypes[rewardType] !== false;

                for (const taskType of allQuestTaskTypes) {
                    const taskIncluded = oldIncludedTypes[taskType] !== false;

                    if (!(rewardIncluded && taskIncluded)) {
                        excludedCombinations.push(getQuestCombinationKey(rewardType, taskType));
                    }
                }
            }

            currentSettings.preventNotificationCombinations = excludedCombinations;
        }

        if (oldAutoCompleteTypes) {
            const enabledTasks = autoCompleteQuestTaskTypes.filter(taskType =>
                oldAutoCompleteTypes[taskType] === true
                && (!oldIncludedTypes || oldIncludedTypes[taskType] !== false)
            );
            const allowedRewards = oldIncludedTypes
                ? allQuestRewardTypes.filter(rewardType => oldIncludedTypes[rewardType] !== false)
                : Array.from(allQuestRewardTypes);
            const autoCompleteCombinations: QuestCombinationKey[] = [];

            for (const rewardType of allowedRewards) {
                for (const taskType of enabledTasks) {
                    autoCompleteCombinations.push(getQuestCombinationKey(rewardType, taskType));
                }
            }

            currentSettings.autoCompleteQuestCombinations = autoCompleteCombinations;
        }

        delete currentSettings.questButtonIncludedTypes;
        delete currentSettings.autoCompleteQuestTypes;
        currentSettings.migrationVersion = 2;
        migrationVersion = 2;
    }

    if (migrationVersion !== initialMigrationVersion) {
        SettingsStore.markAsChanged();
    }
}

export const settings = definePluginSettings({
    migrationVersion: {
        type: OptionType.NUMBER,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The current migration version of the settings."),
        default: MIGRATION_TARGET,
        hidden: true,
    },
    acknowledgedNotices: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "One-time notices that the user has acknowledged."),
        default: { ...defaultAcknowledgedNotices },
        hidden: true,
    },
    settingsSearch: {
        type: OptionType.COMPONENT,
        component: ErrorBoundary.wrap(SettingsSearch) as any,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Search Questify settings."),
    },
    questFeatures: {
        type: OptionType.COMPONENT,
        component: ErrorBoundary.wrap(QuestFeaturesSetting) as any,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Select which Quest features to disable."),
    },
    disableQuestsEverything: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Disable all Quest features."),
        default: defaultDisableQuestsEverything,
        restartNeeded: true,
        hidden: true,
    },
    disableSponsoredBanner: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Disable the sponsored banner on the Quest page."),
        default: defaultDisableSponsoredBanner,
        hidden: true,
    },
    disableAccountPanelPromo: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Disable the promoted Quest popup above your account panel."),
        default: defaultDisableAccountPanelPromo,
        hidden: true,
    },
    disableAccountPanelQuestProgress: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Disable active and completed Quest progress above your account panel."),
        default: defaultDisableAccountPanelQuestProgress,
        restartNeeded: true,
        hidden: true,
    },
    disableOrbsAndQuestsBadges: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Disable the Quest badge on user profiles."),
        default: defaultDisableOrbsAndQuestsBadges,
        restartNeeded: true,
        hidden: true,
    },
    disableFriendsListPromo: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Disable the promotion of Quests for games played by friends."),
        default: defaultDisableFriendsListPromo,
        restartNeeded: true,
        hidden: true,
    },
    disableMembersListPromo: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Disable the actively playing icon in members list items."),
        default: defaultDisableMembersListPromo,
        restartNeeded: true,
        hidden: true,
    },
    allowChangingDangerousSettings: {
        type: OptionType.BOOLEAN,
        description: t("السماح بتغيير الإعدادات الخطرة.", "Allow changing dangerous settings."),
        default: defaultAllowChangingDangerousSettings,
        hidden: true,
    },
    resumeInterruptedQuests: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Resume auto-completing Quests after a reload or restart."),
        default: defaultResumeInterruptedQuests,
        restartNeeded: true,
        hidden: true,
    },
    makeMobileVideoQuestsDesktopCompatible: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Make mobile-only Video Quests compatible with desktop."),
        default: defaultMakeMobileVideoQuestsDesktopCompatible,
        restartNeeded: true,
        hidden: true,
    },
    hideNonAutoCompletableQuests: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Hide incomplete Quests without a supported and enabled auto-complete task."),
        default: defaultHideNonAutoCompletableQuests,
        hidden: true,
    },
    autoEnrollQuests: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Automatically enroll in eligible available Quests on successful fetches while Discord is running."),
        default: defaultAutoEnrollQuests,
        hidden: true,
    },
    autoCompleteQuests: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Automatically enroll in and complete eligible available Quests with supported and enabled task types on successful fetches while Discord is running."),
        default: defaultAutoCompleteQuests,
        hidden: true,
    },
    staggerSequentialAutoCompletes: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Stagger sequentially auto-completing Quests with 5s-3m delays."),
        default: defaultStaggerSequentialAutoCompletes,
        hidden: true,
    },
    autoCompleteQuestsSimultaneously: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Simultaneously auto-complete Quests rather than sequentially."),
        default: defaultAutoCompleteQuestsSimultaneously,
        restartNeeded: true,
        hidden: true,
    },
    completeVideoQuestsQuicker: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Use Discord's progress leeway and elapsed enrollment time for Video Quest auto-completion."),
        default: defaultCompleteVideoQuestsQuicker,
        restartNeeded: true,
        hidden: true,
    },
    preventVideoQuestsPausing: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Prevent pausing the video when the Quest modal loses focus."),
        default: defaultPreventVideoQuestsPausing,
        restartNeeded: true,
        hidden: true,
    },
    autoCompleteQuestCombinations: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Which reward and task combinations to auto-complete."),
        default: Array.from(defaultAutoCompleteQuestCombinations),
        restartNeeded: true,
        hidden: true,
    },
    questRelevancy: {
        type: OptionType.COMPONENT,
        component: ErrorBoundary.wrap(QuestRelevancySetting) as any,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Filter which Quests are eligible for various Questify settings."),
    },
    preventNotificationCombinations: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Reward and task combinations ignored by Quest Button visibility, badge count, and new Quest alerts."),
        default: Array.from(defaultPreventNotificationCombinations),
        hidden: true,
    },
    preventNotificationTerms: {
        type: OptionType.STRING,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Comma-separated terms ignored by Quest Button visibility, badge count, and new Quest alerts."),
        default: defaultPreventNotificationTerms,
        hidden: true,
    },
    hiddenQuestCombinations: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Reward and task combinations hidden from the Quests page and ignored by all Questify settings."),
        default: Array.from(defaultHiddenQuestCombinations),
        hidden: true,
    },
    hiddenQuestTerms: {
        type: OptionType.STRING,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Comma-separated terms hidden from the Quests page and ignored by all Questify settings."),
        default: defaultHiddenQuestTerms,
        hidden: true,
    },
    questButton: {
        type: OptionType.COMPONENT,
        component: ErrorBoundary.wrap(QuestButtonSetting) as any,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Customize the Quest button in the server list."),
    },
    questButtonDisplay: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Which display type to use for the Quest button in the server list."),
        default: defaultQuestButtonDisplay as QuestButtonDisplayMode,
        restartNeeded: true,
        hidden: true,
    },
    questButtonIndicator: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Which display type to use for the unclaimed indicator on the Quest button in the server list."),
        default: defaultQuestButtonIndicator as QuestButtonIndicatorMode,
        hidden: true,
    },
    questButtonBadgeCount: {
        type: OptionType.NUMBER,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The current number of relevant unclaimed Quests."),
        default: defaultQuestButtonBadgeCount,
        hidden: true,
    },
    questButtonBadgeColor: {
        type: OptionType.NUMBER | OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The color of the Quest button badge in the server list."),
        default: defaultQuestButtonBadgeColor as number | null,
        hidden: true,
    },
    questButtonLeftClickAction: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The action to perform when left-clicking the Quest button in the server list."),
        default: defaultLeftClickAction as QuestButtonAction,
        hidden: true,
    },
    questButtonMiddleClickAction: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The action to perform when middle-clicking the Quest button in the server list."),
        default: defaultMiddleClickAction as QuestButtonAction,
        hidden: true,
    },
    questButtonRightClickAction: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The action to perform when right-clicking the Quest button in the server list."),
        default: defaultRightClickAction as QuestButtonAction,
        hidden: true,
    },
    questNotifications: {
        type: OptionType.COMPONENT,
        component: ErrorBoundary.wrap(QuestNotificationsSetting) as any,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Configure Quest completed and new Quest detected notifications."),
    },
    notifyOnQuestComplete: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Show a notification when a Quest is completed."),
        default: defaultNotifyOnQuestComplete,
        hidden: true,
    },
    notifyOnNewQuests: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Show a notification when new Quests are detected."),
        default: defaultNotifyOnNewQuests,
        hidden: true,
    },
    notifyOnNewExcludedQuests: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Show a notification when new excluded Quests are detected."),
        default: defaultNotifyOnNewExcludedQuests,
        hidden: true,
    },
    questCompletedAlertSound: {
        type: OptionType.STRING | OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The sound to play when a Quest is completed."),
        default: defaultQuestCompletedAlertSound as string | null,
        hidden: true,
    },
    questCompletedAlertVolume: {
        type: OptionType.NUMBER,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The volume for the Quest completed alert sound."),
        default: defaultQuestCompletedAlertVolume,
        hidden: true,
    },
    questFetchInterval: {
        type: OptionType.NUMBER,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The interval in seconds to fetch Quests from Discord."),
        default: defaultQuestFetchInterval,
        hidden: true,
    },
    newQuestAlertSound: {
        type: OptionType.STRING | OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The sound to play when new Quests are detected."),
        default: defaultNewQuestAlertSound as string | null,
        hidden: true,
    },
    newQuestAlertVolume: {
        type: OptionType.NUMBER,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The volume for the new Quest alert sound."),
        default: defaultNewQuestAlertVolume,
        hidden: true,
    },
    newExcludedQuestAlertSound: {
        type: OptionType.STRING | OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The sound to play when new excluded Quests are detected."),
        default: defaultNewExcludedQuestAlertSound as string | null,
        hidden: true,
    },
    newExcludedQuestAlertVolume: {
        type: OptionType.NUMBER,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The volume for the new excluded Quest alert sound."),
        default: defaultNewExcludedQuestAlertVolume,
        hidden: true,
    },
    questTiles: {
        type: OptionType.COMPONENT,
        component: ErrorBoundary.wrap(QuestTilesSetting) as any,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Customize the appearance of Quest tiles in the Quests page."),
    },
    questTileUnclaimedColor: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The color of unclaimed Quest tiles in the Quests page."),
        default: { ...defaultQuestTileUnclaimedColorSetting },
        hidden: true,
    },
    questTileClaimedColor: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The color of claimed Quest tiles in the Quests page."),
        default: { ...defaultQuestTileClaimedColorSetting },
        hidden: true,
    },
    questTileIgnoredColor: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The color of ignored Quest tiles in the Quests page."),
        default: { ...defaultQuestTileIgnoredColorSetting },
        hidden: true,
    },
    questTileExpiredColor: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "The color of expired Quest tiles in the Quests page."),
        default: { ...defaultQuestTileExpiredColorSetting },
        hidden: true,
    },
    questTileGradient: {
        type: OptionType.STRING,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Style of the gradient used in the Quest tiles."),
        default: defaultQuestTileGradient,
        hidden: true,
    },
    questTilePreload: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Attempt to preload the assets for the Quest tiles."),
        default: defaultQuestTilePreload,
        hidden: true,
    },
    reorderQuests: {
        type: OptionType.COMPONENT,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Sort Quests by their status."),
        component: ErrorBoundary.wrap(ReorderQuestsSetting) as any,
    },
    questOrder: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Sort order for Quest status groups."),
        default: Array.from(defaultQuestOrder) as QuestOrderStatus[],
        hidden: true,
    },
    hiddenQuestStatuses: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Quest status groups to hide."),
        default: Array.from(defaultHiddenQuestStatuses),
        hidden: true,
    },
    unclaimedSubsort: {
        type: OptionType.STRING,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Subsort method for unclaimed Quests."),
        default: defaultUnclaimedSubsort,
        hidden: true,
    },
    claimedSubsort: {
        type: OptionType.STRING,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Subsort method for claimed Quests."),
        default: defaultClaimedSubsort,
        hidden: true,
    },
    ignoredSubsort: {
        type: OptionType.STRING,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Subsort method for ignored Quests."),
        default: defaultIgnoredSubsort,
        hidden: true,
    },
    expiredSubsort: {
        type: OptionType.STRING,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Subsort method for expired Quests."),
        default: defaultExpiredSubsort,
        hidden: true,
    },
    isOnQuestsPage: {
        type: OptionType.BOOLEAN,
        description: t("ما إذا كان المستخدم على صفحة المهام حالياً.", "Whether the user is currently on the Quests page."),
        default: defaultIsOnQuestsPage,
        hidden: true,
    },
    rememberQuestPageSort: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Remember the last used sort on the Quests page."),
        default: defaultRememberQuestPageSort,
        hidden: true,
    },
    rememberQuestPageFilters: {
        type: OptionType.BOOLEAN,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Remember the last used filters on the Quests page."),
        default: defaultRememberQuestPageFilters,
        hidden: true,
    },
    lastQuestPageSort: {
        type: OptionType.STRING,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Remember the last used sort on the Quests page."),
        default: defaultLastQuestPageSort,
        hidden: true,
    },
    lastQuestPageFilters: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "Remember the last used filters on the Quests page."),
        default: defaultLastQuestPageFilters,
        hidden: true,
    },
    ignoredQuestIDs: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "An array of Quest IDs that are ignored."),
        default: defaultIgnoredQuestIDs,
        hidden: true,
    },
    resumeQuestIDs: {
        type: OptionType.CUSTOM,
        description: t("إصدار الترحيل الحالي للإعدادات.", "An array of Quest IDs that are being or are queued to be auto-completed in the background."),
        default: defaultResumeQuestIDs,
        hidden: true,
    },
}).withPrivateSettings<{
    usedKonamiCode?: boolean;
    autoEnrollQuestsUnpaused?: boolean;
    autoCompleteQuestsUnpaused?: boolean;
    enrollmentRateLimitBlockedUntil?: Record<string, number>;
}>();
