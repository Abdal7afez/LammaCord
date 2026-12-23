/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { EquicordDevs } from "@utils/constants";
import { t } from "@utils/lammaCordI18n";
import definePlugin from "@utils/types";

export default definePlugin({
    name: "ShowResourceChannels",
    description: t("يعرض القنوات المخفية خلف موارد السيرفر في قائمة القنوات", "shows the channels hidden behind the server resources in the channel list"),
    tags: ["Servers"],
    authors: [EquicordDevs.VillainsRule],
    patches: [
        {
            find: ".GUILD_DIRECTORY:null",
            replacement: [
                {
                    match: /\i\.hideResourceChannels&&/,
                    replace: "false&&"
                }
            ]
        }
    ]
});
