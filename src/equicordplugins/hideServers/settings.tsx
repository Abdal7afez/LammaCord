/*
 * Vencord, a Discord client mod
 * Copyright (c) 2024 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { Button } from "@components/Button";
import { t } from "@utils/lammaCordI18n";
import { OptionType } from "@utils/types";
import { useStateFromStores } from "@webpack/common";

import { addIndicator, removeIndicator } from ".";
import { HiddenServersMenu } from "./components/HiddenServersMenu";
import { HiddenServersStore } from "./HiddenServersStore";

export default definePluginSettings({
    showIndicator: {
        type: OptionType.BOOLEAN,
        description: t("يعرض قائمة لإظهار السيرفرات المخفية في أسفل القائمة", "Show menu to unhide servers at the bottom of the list"),
        default: true,
        onChange: val => {
            if (val) {
                addIndicator();
            } else {
                removeIndicator();
            }
        }
    },
    guildsList: {
        type: OptionType.COMPONENT,
        description: t("إزالة السيرفرات المخفية", "Remove hidden servers"),
        component: () => {
            const detail = useStateFromStores([HiddenServersStore], () => HiddenServersStore.hiddenGuildsDetail());
            return <HiddenServersMenu guilds={detail} />;
        }
    },
    resetHidden: {
        type: OptionType.COMPONENT,
        description: t("يعرض قائمة لإظهار السيرفرات المخفية في أسفل القائمة", "Remove all hidden guilds from the list"),
        component: () => (
            <div>
                <Button
                    size="small"
                    variant="dangerPrimary"
                    onClick={() => HiddenServersStore.clearHidden()}
                >
                    Reset Hidden Servers
                </Button>
            </div>
        ),
    },
});
