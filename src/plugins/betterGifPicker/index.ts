/*
 * Vencord, a Discord client mod
 * Copyright (c) 2024 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Devs } from "@utils/constants";
import { t } from "@utils/lammaCordI18n";
import definePlugin from "@utils/types";

export default definePlugin({
    name: "BetterGifPicker",
    description: t("إبقاء منتقي الـ GIF مفتوحاً بعد الاختيار", "Makes the gif picker open the favorite category by default"),
    tags: ["Emotes", "Customisation"],
    authors: [Devs.Samwich],
    patches: [
        {
            find: "renderHeaderContent(){",
            replacement: [
                {
                    match: /(?<=state={resultType:)null/,
                    replace: '"Favorites"'
                }
            ]
        },
    ],
});
