/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { t } from "@utils/lammaCordI18n";
import { makeRange, OptionType } from "@utils/types";

import { apiConstants } from "./lib/api";
import Settings from "./ui/settings";

export default definePluginSettings({
    collapseSongList: {
        type: OptionType.BOOLEAN,
        description: t("يطوي قائمة الأغاني في ملفات المستخدمين إلى زر يفتح قائمة منفصلة", "Collapses the song list on user profiles to a button which opens a separate menu"),
        default: false,
    },
    profileSongsLimit: {
        type: OptionType.SLIDER,
        description: t("يطوي قائمة الأغاني في ملفات المستخدمين إلى زر يفتح قائمة منفصلة", "How many songs are shown when initially clicking on a user"),
        default: apiConstants.songLimit,
        markers: makeRange(1, 3),
    },
    previewVolume: {
        type: OptionType.SLIDER,
        description: t("يطوي قائمة الأغاني في ملفات المستخدمين إلى زر يفتح قائمة منفصلة", "Volume of song previews when played"),
        markers: [0, 25, 50, 100],
        default: 100,
        stickToMarkers: false
    },
    manager: {
        type: OptionType.COMPONENT,
        component: () => <Settings />,
    },
}, {
    profileSongsLimit: {
        disabled() {
            return this.store.collapseSongList;
        },
    },
});
