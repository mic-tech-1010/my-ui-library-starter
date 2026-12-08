import "htmx.org";

import Alpine from "alpinejs";
import focus from "@alpinejs/focus";
import collapse from "@alpinejs/collapse";
import intersect from "@alpinejs/intersect";
import { registerReveal } from "./reveal";

// Register Alpine plugins
Alpine.plugin(focus);
Alpine.plugin(collapse);
Alpine.plugin(intersect);
registerReveal(Alpine);

// Expose Alpine globally
window.Alpine = Alpine;

// Start Alpine
Alpine.start();


