/*
 * Vencord, a Discord client mod
 * Copyright (c) 2024 sadan
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { t } from "@utils/lammaCordI18n";
import { OptionType } from "@utils/types";

export interface folderIcon {
    url: string,
    size: number,
}
export type folderIconsData = Record<string, folderIcon | null>;

export const settings = definePluginSettings({
    solidIcon: {
        type: OptionType.BOOLEAN,
        default: false,
        description: t("استخدام خلفية صلبة خلف الصورة", "Use a solid background on the background of the image")
    },
    folderIcons: {
        type: OptionType.COMPONENT,
        hidden: true,
        description: t("استخدام خلفية صلبة خلف الصورة", "folder icon settings"),
        component: () => <></>
    }
});
