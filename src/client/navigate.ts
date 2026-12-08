import type {
    NavigationOptions,
} from "../components/ui/link";

/* ----------------------------------------
   HTMX TYPES
---------------------------------------- */

type HtmxNavigationContext = {
    target: Element;
    swapStyle: string;
    select?: string;
    transition?: boolean;
    push?: "true" | string;
    replace?: "true" | string;
};

type HtmxApi = {
    ajax(
        verb: "GET",
        path: string,
        context: HtmxNavigationContext
    ): Promise<unknown>;
};

declare global {
    interface Window {
        htmx: HtmxApi;
    }
}

/* ----------------------------------------
   NAVIGATE
---------------------------------------- */

export type NavigateOptions = NavigationOptions & {
    target: string;
};

export function navigate(
    href: string,
    options: NavigateOptions
): Promise<unknown> {
    const target = document.querySelector(options.target);

    if (!target) {
        throw new Error(
            `Navigation target "${options.target}" was not found.`
        );
    }

    const {
        target: _target,
        select,
        swap = "innerHTML",
        transition = false,
        history = "push",
    } = options;

    const context: HtmxNavigationContext = {
        target,
        swapStyle: swap,
        transition,
    };

    if (select) {
        context.select = select;
    }

    if (history === "push") {
        context.push = "true";
    } else if (history === "replace") {
        context.replace = "true";
    }

    return window.htmx.ajax("GET", href, context);
}