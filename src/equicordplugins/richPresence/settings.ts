/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { t } from "@utils/lammaCordI18n";
import { OptionType } from "@utils/types";

import { SettingsPanel } from "./SettingsPanel";
import { NameFormat } from "./types";

export let onServiceChange: (() => void) | null = null;
export function setOnServiceChange(fn: (() => void) | null) { onServiceChange = fn; }

export const settings = definePluginSettings({
    enabled: {
        description: t("تفعيل خدمات Rich Presence.", "Enable rich presence services."),
        type: OptionType.BOOLEAN,
        default: true,
        restartNeeded: false,
        onChange: () => onServiceChange?.(),
    },
    serviceSettings: {
        type: OptionType.COMPONENT,
        description: t("إعداد الخدمة.", "Service configuration."),
        component: SettingsPanel,
    },

    // Per-service enable toggles
    abs_enabled: {
        description: t("تفعيل حضور AudioBookShelf.", "Enable AudioBookShelf presence."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
        onChange: () => onServiceChange?.(),
    },
    tosu_enabled: {
        description: t("تفعيل حضور osu! (tosu).", "Enable osu! (tosu) presence."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
        onChange: () => onServiceChange?.(),
    },
    sfm_enabled: {
        description: t("تفعيل حضور stats.fm.", "Enable stats.fm presence."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
        onChange: () => onServiceChange?.(),
    },
    jf_enabled: {
        description: t("تفعيل حضور Jellyfin.", "Enable Jellyfin presence."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
        onChange: () => onServiceChange?.(),
    },
    gr_enabled: {
        description: t("تفعيل حضور Gensokyo Radio.", "Enable Gensokyo Radio presence."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
        onChange: () => onServiceChange?.(),
    },
    nd_enabled: {
        description: t("تفعيل خدمات Rich Presence.", "Enable Navidrome presence."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
        onChange: () => onServiceChange?.(),
    },
    px_enabled: {
        description: t("تفعيل خدمات Rich Presence.", "Enable Plex presence."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
        onChange: () => onServiceChange?.(),
    },

    // AudioBookShelf
    abs_serverUrl: {
        description: t("رابط خادم AudioBookShelf.", "AudioBookShelf server URL."),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    abs_username: {
        description: t("اسم مستخدم AudioBookShelf.", "AudioBookShelf username."),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    abs_password: {
        description: t("كلمة مرور AudioBookShelf.", "AudioBookShelf password."),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },

    // stats.fm
    sfm_username: {
        description: t("اسم مستخدم Stats.fm.", "Stats.fm username."),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    sfm_shareUsername: {
        description: t("تفعيل خدمات Rich Presence.", "Show link to stats.fm profile."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
    },
    sfm_shareSong: {
        description: t("تفعيل خدمات Rich Presence.", "Show link to song on stats.fm."),
        type: OptionType.BOOLEAN,
        default: true,
        hidden: true,
    },
    sfm_hideWithSpotify: {
        description: t("إخفاء حضور stats.fm إذا كان Spotify يعمل.", "Hide stats.fm presence if Spotify is running."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
    },
    sfm_hideWithExternalRPC: {
        description: t("إخفاء حضور stats.fm إذا كان RPC خارجي يعمل.", "Hide stats.fm presence if an external RPC is running."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
    },
    sfm_statusName: {
        description: t("نص الحالة المخصص.", "Custom status text."),
        type: OptionType.STRING,
        default: "Stats.fm",
        hidden: true,
    },
    sfm_nameFormat: {
        description: t("تنسيق الاسم.", "Name format."),
        type: OptionType.SELECT,
        options: [
            { label: "Use custom status name", value: NameFormat.StatusName, default: true },
            { label: "Use format 'artist - song'", value: NameFormat.ArtistFirst },
            { label: "Use format 'song - artist'", value: NameFormat.SongFirst },
            { label: "Use artist name only", value: NameFormat.ArtistOnly },
            { label: "Use song name only", value: NameFormat.SongOnly },
            { label: "Use album name", value: NameFormat.AlbumName },
        ],
        hidden: true,
    },
    sfm_useListeningStatus: {
        description: t("إظهار حالة الاستماع.", "Show listening status."),
        type: OptionType.BOOLEAN,
        default: true,
        hidden: true,
    },
    sfm_missingArt: {
        description: t("تفعيل خدمات Rich Presence.", "Fallback when art is missing."),
        type: OptionType.SELECT,
        options: [
            { label: "Use large Stats.fm logo", value: "StatsFmLogo", default: true },
            { label: "Use generic placeholder", value: "placeholder" },
        ],
        hidden: true,
    },
    sfm_showLogo: {
        description: t("إظهار شعار Stats.fm بجانب صورة الألبوم.", "Show Stats.fm logo next to album art."),
        type: OptionType.BOOLEAN,
        default: true,
        hidden: true,
    },
    sfm_alwaysHideArt: {
        description: t("تفعيل خدمات Rich Presence.", "Disable downloading album art."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
    },

    // tosu
    tosu_serverUrl: {
        description: t("تفعيل خدمات Rich Presence.", "tosu domain URL."),
        type: OptionType.STRING,
        default: "",
        hidden: true
    },
    tosu_privacyMode: {
        description: t("تفعيل خدمات Rich Presence.", "Privacy Mode"),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true
    },

    // Jellyfin
    jf_serverUrl: {
        description: t("رابط خادم Jellyfin.", "Jellyfin server URL."),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    jf_apiKey: {
        description: t("مفتاح API لـ Jellyfin.", "Jellyfin API key."),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    jf_userId: {
        description: t("معرف مستخدم Jellyfin.", "Jellyfin user ID."),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    jf_nameDisplay: {
        description: t("تنسيق عرض الاسم.", "Name display format."),
        type: OptionType.SELECT,
        options: [
            { label: "Series/Movie Name", value: "default", default: true },
            { label: "Series - Episode/Track/Movie Name", value: "full" },
            { label: "Custom", value: "custom" },
        ],
        hidden: true,
    },
    jf_customName: {
        description: t("قالب الاسم المخصص.", "Custom name template."),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    jf_coverType: {
        description: t("تفعيل خدمات Rich Presence.", "Cover type for TV shows."),
        type: OptionType.SELECT,
        options: [
            { label: "Series Cover", value: "series", default: true },
            { label: "Episode Cover", value: "episode" },
        ],
        hidden: true,
    },
    jf_episodeFormat: {
        description: t("تنسيق رقم الحلقة.", "Episode number format."),
        type: OptionType.SELECT,
        options: [
            { label: "S01E01", value: "long", default: true },
            { label: "1x01", value: "short" },
            { label: "Season 1 Episode 1", value: "fulltext" },
        ],
        hidden: true,
    },
    jf_showEpisodeName: {
        description: t("إظهار اسم الحلقة بعد معلومات الموسم/الحلقة.", "Show episode name after season/episode info."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
    },
    jf_overrideType: {
        description: t("تفعيل خدمات Rich Presence.", "Override rich presence type."),
        type: OptionType.SELECT,
        options: [
            { label: "Off", value: "off", default: true },
            { label: "Listening", value: "2" },
            { label: "Playing", value: "0" },
            { label: "Streaming", value: "1" },
            { label: "Watching", value: "3" },
        ],
        hidden: true,
    },
    jf_showPausedState: {
        description: t("إظهار الحضور عند إيقاف الوسائط مؤقتاً.", "Show presence when media is paused."),
        type: OptionType.BOOLEAN,
        default: true,
        hidden: true,
    },
    jf_privacyMode: {
        description: t("إخفاء تفاصيل الوسائط.", "Hide media details."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
    },

    // Plex
    px_serverUrl: {
        description: t("تفعيل خدمات Rich Presence.", "Plex server URL."),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    px_token: {
        description: t("تفعيل خدمات Rich Presence.", "Plex token."),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    px_username: {
        description: t("تفعيل خدمات Rich Presence.", "Plex username to show sessions for."),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    px_showEpisodeName: {
        description: t("إظهار اسم الحلقة بعد معلومات الموسم/الحلقة.", "Show episode name after season/episode info."),
        type: OptionType.BOOLEAN,
        default: true,
        hidden: true,
    },
    px_showCover: {
        description: t("تفعيل خدمات Rich Presence.", "Show cover art. Your Plex token is sent to Discord in the image URL."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
    },
    px_showPausedState: {
        description: t("إظهار الحضور عند إيقاف الوسائط مؤقتاً.", "Show presence when media is paused."),
        type: OptionType.BOOLEAN,
        default: true,
        hidden: true,
    },
    px_privacyMode: {
        description: t("إخفاء تفاصيل الوسائط.", "Hide media details."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
    },

    // Gensokyo Radio
    gr_refreshInterval: {
        description: t("فترة التحديث بالثواني.", "Refresh interval in seconds."),
        type: OptionType.SLIDER,
        markers: [1, 2, 2.5, 3, 5, 10, 15],
        default: 15,
        hidden: true,
    },

    // Navidrome
    nd_serverUrl: {
        description: t("تفعيل خدمات Rich Presence.", "Navidrome Server URL (e.g. https://navidrome.example.com)"),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },

    nd_username: {
        description: t("تفعيل خدمات Rich Presence.", "Navidrome Username"),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    nd_password: {
        description: t("تفعيل خدمات Rich Presence.", "Navidrome Password"),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    nd_clientId: {
        description: t("تفعيل خدمات Rich Presence.", "Optional Discord Application Client ID"),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    nd_showSmallImage: {
        description: t("تفعيل خدمات Rich Presence.", "Show Navidrome logo in bottom right of album art."),
        type: OptionType.BOOLEAN,
        default: false,
        hidden: true,
    },
    nd_showAlbum: {
        description: t("تفعيل خدمات Rich Presence.", "Show album name in presence."),
        type: OptionType.BOOLEAN,
        default: true,
        hidden: true,
    },
    nd_albumArtMode: {
        description: t("تفعيل خدمات Rich Presence.", "How to fetch album art."),
        type: OptionType.SELECT,
        options: [
            { label: "None", value: "none", default: true },
            { label: "Navidrome Instance (Exposes Server URL to Discord, no auth sent)", value: "instance" },
            { label: "Last.fm API (Sends track metadata to Last.fm)", value: "lastfm" },
        ],
        hidden: true,
    },
    nd_lastfmApiKey: {
        description: t("تفعيل خدمات Rich Presence.", "Optional Last.fm API Key"),
        type: OptionType.STRING,
        default: "",
        hidden: true,
    },
    nd_refreshInterval: {
        description: t("فترة التحديث بالثواني.", "Refresh interval in seconds."),
        type: OptionType.SLIDER,
        markers: [1, 2, 5, 10, 15],
        default: 10,
        hidden: true,
    },
    nd_activityType: {
        type: OptionType.SELECT,
        description: t("تفعيل خدمات Rich Presence.", "Which type of activity"),
        options: [
            { label: "Listening", value: 2, default: true },
            { label: "Playing (Fixes hidden lines)", value: 0 },
            { label: "Watching", value: 3 }
        ],
        hidden: true,
    },
    nd_nameString: {
        type: OptionType.STRING,
        description: t("تفعيل خدمات Rich Presence.", "Activity name format string"),
        default: "Navidrome",
        hidden: true,
    },
    nd_detailsString: {
        type: OptionType.STRING,
        description: t("تفعيل خدمات Rich Presence.", "Activity details format string"),
        default: "{song}",
        hidden: true,
    },
    nd_stateString: {
        type: OptionType.STRING,
        description: t("تفعيل خدمات Rich Presence.", "Activity state format string"),
        default: "{artist}",
        hidden: true,
    },
    nd_largeTextString: {
        type: OptionType.STRING,
        description: t("تفعيل خدمات Rich Presence.", "Activity large text format string"),
        default: "{album}",
        hidden: true,
    },
    nd_statusDisplayType: {
        description: t("تفعيل خدمات Rich Presence.", "Show the track / artist name in the member list"),
        type: OptionType.SELECT,
        options: [
            {
                label: "Don't show (shows generic listening message)",
                value: "off"
            },
            {
                label: "Show artist name",
                value: "artist",
                default: true
            },
            {
                label: "Show track name",
                value: "track"
            }
        ],
        hidden: true,
    },
    nd_hideOnPause: {
        description: t("تفعيل خدمات Rich Presence.", "Hide Rich Presence when music is paused"),
        type: OptionType.BOOLEAN,
        default: true,
        hidden: true,
    }
});

export type SettingsStore = typeof settings["store"];
