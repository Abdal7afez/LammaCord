/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { CspPolicies } from "@main/csp";

// Allow all domains to use the resource types supported by this helper.
CspPolicies["*"] = ["connect-src", "img-src", "style-src", "font-src", "media-src", "script-src", "worker-src"];
