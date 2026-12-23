/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { t } from "@utils/lammaCordI18n";
import { OptionType } from "@utils/types";
import { React } from "@webpack/common";

export const settings = definePluginSettings({
    memberList: {
        type: OptionType.BOOLEAN,
        description: t("عرض أيقونات النشاط في قائمة الأعضاء", "Show activity icons in the member list"),
        default: true,
        restartNeeded: true,
    },
    iconSize: {
        type: OptionType.SLIDER,
        description: t("عرض أيقونات النشاط في قائمة الأعضاء", "Size of the activity icons"),
        markers: [10, 15, 20],
        default: 15,
        stickToMarkers: false,
    },
    specialFirst: {
        type: OptionType.BOOLEAN,
        description: t("عرض أيقونات النشاط في قائمة الأعضاء", "Show special activities first (Currently Spotify and Twitch)"),
        default: true,
        restartNeeded: false,
    },
    renderGifs: {
        type: OptionType.BOOLEAN,
        description: t("عرض أيقونات النشاط في قائمة الأعضاء", "Allow rendering GIFs"),
        default: true,
        restartNeeded: false,
    },
    removeGameActivityStatus: {
        type: OptionType.BOOLEAN,
        description: t("عرض أيقونات النشاط في قائمة الأعضاء", "Remove game activity icon and status"),
        default: false,
        restartNeeded: true,
    },
    divider: {
        type: OptionType.COMPONENT,
        description: t("عرض أيقونات النشاط في قائمة الأعضاء", ""),
        component: () => (
            <div style={{
                width: "100%",
                height: 1,
                borderTop: "thin solid var(--input-border-default, var(--input-border))",
                paddingTop: 5,
                paddingBottom: 5
            }} />
        ),
    },
    userPopout: {
        type: OptionType.BOOLEAN,
        description: t("عرض أيقونات النشاط في قائمة الأعضاء", "Show all activities in the profile popout/sidebar"),
        default: true,
        restartNeeded: true,
    },
    hideTooltip: {
        type: OptionType.BOOLEAN,
        description: t("عرض أيقونات النشاط في قائمة الأعضاء", "Hides activities in various places"),
        default: true,
    },
    allActivitiesStyle: {
        type: OptionType.SELECT,
        description: t("أسلوب عرض جميع الأنشطة", "Style for showing all activities"),
        options: [
            {
                default: true,
                label: t("دوّار", "Carousel"),
                value: "carousel",
            },
            {
                label: t("قائمة", "List"),
                value: "list",
            },
        ]
    }
});
