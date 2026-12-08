type Attrs = string | object | undefined;

/* ----------------------------------------
   ATTRIBUTE UTILITIES

   KitaJS attrs supports both strings
   and objects. Preserve either format.
---------------------------------------- */


function escapeAttr(value: string) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

export function mergeAttrs(
    attrs: Attrs,
    extra: Record<string, unknown>,
): string | Record<string, unknown> {
    // String attributes cannot be reliably parsed or merged.
    // Preserve the original string and append the extra attributes.
    if (typeof attrs === "string") {
        const additionalAttrs = Object.entries(extra)
            .filter(([, value]) => value !== undefined && value !== null)
            .map(([key, value]) => {
                if (value === true) return key;
                if (value === false) return "";

                return `${key}="${escapeAttr(String(value))}"`;
            })
            .filter(Boolean)
            .join(" ");

        return [attrs, additionalAttrs].filter(Boolean).join(" ");
    }

    // Merge object attributes.
    return {
        ...(attrs && typeof attrs === "object" && !Array.isArray(attrs)
            ? attrs
            : {}),
        ...extra,
    };
}