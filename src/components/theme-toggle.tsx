import { Html } from "@elysia/html";
import { cn, mergeAttrs, type NativeProps } from "./utils";

export type ThemeToggleProps = NativeProps<"button">;

export function ThemeToggle({
    children,
    class: className,
    attrs,
    type = "button",
    ...props
}: ThemeToggleProps) {
    return (
        <button
            type={type}
            aria-label="Toggle theme"
            title="Toggle theme"
            attrs={mergeAttrs(attrs, {
                "x-data": `{
                    dark: document.documentElement.classList.contains('dark'),

                    toggle() {
                        this.dark = !this.dark;

                        document.documentElement.classList.toggle(
                            'dark',
                            this.dark
                        );

                        localStorage.setItem(
                            'theme',
                            this.dark ? 'dark' : 'light'
                        );
                    }
                }`,
                "x-on:click": "toggle()",
                "x-bind:aria-pressed": "dark",
                "x-bind:aria-label":
                    "dark ? 'Switch to light mode' : 'Switch to dark mode'",
            })}
            class={cn(
                "inline-flex size-9 items-center justify-center",
                "rounded-(--radius) text-muted-foreground transition-colors",
                "hover:bg-accent hover:text-accent-foreground",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-ring focus-visible:ring-offset-2",
                "focus-visible:ring-offset-background",
                className,
            )}
            {...props}
        >
            {children ?? (
                <>
                    {/* Sun icon */}
                    <svg
                        x-cloak
                        attrs={{
                            "x-show": "dark",
                        }}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="1.8"
                        aria-hidden="true"
                        class="size-5"
                    >
                        <circle cx="12" cy="12" r="4" />
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M12 2v2m0 16v2m10-10h-2M4 12H2m17.07-7.07-1.42 1.42M6.35 17.65l-1.42 1.42m14.14 0-1.42-1.42M6.35 6.35 4.93 4.93"
                        />
                    </svg>

                    {/* Moon icon */}
                    <svg
                        x-cloak
                        attrs={{
                            "x-show": "!dark",
                        }}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="1.8"
                        aria-hidden="true"
                        class="size-5"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6.5 6.5 0 0 0 8.268 8.268c.344-.215.825-.003.803.401Z"
                        />
                    </svg>
                </>
            )}
        </button>
    );
}