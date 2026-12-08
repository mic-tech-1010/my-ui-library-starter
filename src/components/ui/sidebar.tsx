import { Html } from "@elysia/html";
import { cn, mergeAttrs, type NativeProps } from "../utils";

/* ----------------------------------------
   SIDEBAR PROVIDER
---------------------------------------- */

export type SidebarProviderProps = NativeProps<"div"> & {
    defaultCollapsed?: boolean;
};

export function SidebarProvider({
    children,
    defaultCollapsed = false,
    class: className,
    attrs,
    ...props
}: SidebarProviderProps) {
    return (
        <div
            attrs={mergeAttrs(attrs, {
                "x-data": `{
          collapsed: ${defaultCollapsed},
          mobileOpen: false,
          isMobile: window.matchMedia('(max-width: 767px)').matches,
          mediaQuery: null,
          handleMediaChange: null,

          init() {
            this.mediaQuery = window.matchMedia('(max-width: 767px)');

            this.handleMediaChange = (event) => {
              this.isMobile = event.matches;
              this.mobileOpen = false;
            };

            this.mediaQuery.addEventListener('change', this.handleMediaChange);
          },

          destroy() {
            this.mediaQuery?.removeEventListener('change', this.handleMediaChange);
          },

          toggleSidebar() {
            if (this.isMobile) {
              this.mobileOpen = !this.mobileOpen;
            } else {
              this.collapsed = !this.collapsed;
            }
          },

          openSidebar() {
            if (this.isMobile) {
              this.mobileOpen = true;
            } else {
              this.collapsed = false;
            }
          },

          closeSidebar() {
            if (this.isMobile) {
              this.mobileOpen = false;
            } else {
              this.collapsed = true;
            }
          }
        }`,
            })}
            class={cn(
                "group/sidebar flex min-h-svh w-full",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   SIDEBAR ROOT
---------------------------------------- */

export type SidebarProps = NativeProps<"aside"> & {
    side?: "left" | "right";
    variant?: "sidebar" | "floating" | "inset";
};

export function Sidebar({
    children,
    side = "left",
    variant = "sidebar",
    class: className,
    attrs,
    ...props
}: SidebarProps) {
    const mobileHiddenClass =
        side === "left" ? "-translate-x-full" : "translate-x-full";

    return (
        <aside
            data-sidebar="sidebar"
            data-side={side}
            data-variant={variant}
            attrs={mergeAttrs(attrs, {
                "x-bind:class": `{
          'w-16': collapsed && !isMobile,
          'w-64': !collapsed || isMobile,
          'translate-x-0': !isMobile || mobileOpen,
          '${mobileHiddenClass}': isMobile && !mobileOpen
        }`,
                "x-bind:aria-hidden": "isMobile && !mobileOpen",
            })}
            aria-label="Sidebar navigation"
            class={cn(
                "group/sidebar z-40 flex h-svh shrink-0 flex-col",
                "fixed inset-y-0 md:sticky md:top-0",
                "w-64 border-border bg-sidebar text-sidebar-foreground",
                "transition-[width,transform] duration-200 ease-in-out",
                side === "left" ? "left-0 border-r" : undefined,
                side === "right" ? "right-0 border-l" : undefined,
                variant === "floating"
                    ? [
                        "md:my-2 md:h-[calc(100svh-1rem)]",
                        "md:rounded-lg md:border",
                        side === "left" ? "md:ml-2" : undefined,
                        side === "right" ? "md:mr-2" : undefined,
                    ]
                    : undefined,
                variant === "inset" ? "md:border-transparent" : undefined,
                className,
            )}
            {...props}
        >
            {children}
        </aside>
    );
}

/* ----------------------------------------
   SIDEBAR INSET
---------------------------------------- */

export type SidebarInsetProps = NativeProps<"main">;

export function SidebarInset({
    children,
    class: className,
    ...props
}: SidebarInsetProps) {
    return (
        <main
            data-sidebar="inset"
            class={cn(
                "relative flex min-h-svh min-w-0 flex-1 flex-col",
                "bg-background text-foreground",
                className,
            )}
            {...props}
        >
            {children}
        </main>
    );
}

/* ----------------------------------------
   SIDEBAR TRIGGER
---------------------------------------- */

export type SidebarTriggerProps = NativeProps<"button">;

export function SidebarTrigger({
    children,
    class: className,
    attrs,
    type = "button",
    ...props
}: SidebarTriggerProps) {
    return (
        <button
            type={type}
            aria-label="Toggle sidebar"
            attrs={mergeAttrs(attrs, {
                "x-on:click": "toggleSidebar()",
                "x-bind:aria-expanded": "isMobile ? mobileOpen : !collapsed",
            })}
            class={cn(
                "inline-flex size-9 shrink-0 items-center justify-center",
                "rounded-md text-muted-foreground transition-colors",
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                className,
            )}
            {...props}
        >
            {children}
        </button>
    );
}

/* ----------------------------------------
   SIDEBAR OVERLAY
---------------------------------------- */

export type SidebarOverlayProps = NativeProps<"button">;

export function SidebarOverlay({
    class: className,
    attrs,
    type = "button",
    ...props
}: SidebarOverlayProps) {
    return (
        <button
            type={type}
            aria-label="Close sidebar"
            attrs={mergeAttrs(attrs, {
                "x-cloak": "",
                "x-show": "isMobile && mobileOpen",
                "x-on:click": "closeSidebar()",
                "x-transition:enter": "transition-opacity duration-200",
                "x-transition:enter-start": "opacity-0",
                "x-transition:enter-end": "opacity-100",
                "x-transition:leave": "transition-opacity duration-200",
                "x-transition:leave-start": "opacity-100",
                "x-transition:leave-end": "opacity-0",
            })}
            class={cn(
                "fixed inset-0 z-30 bg-black/50 md:hidden",
                className,
            )}
            {...props}
        />
    );
}

/* ----------------------------------------
   SIDEBAR RAIL
---------------------------------------- */

export type SidebarRailProps = NativeProps<"button">;

export function SidebarRail({
    class: className,
    attrs,
    type = "button",
    ...props
}: SidebarRailProps) {
    return (
        <button
            type={type}
            aria-label="Toggle sidebar"
            title="Toggle sidebar"
            attrs={mergeAttrs(attrs, {
                "x-on:click": "toggleSidebar()",
                "x-show": "!isMobile",
            })}
            class={cn(
                "absolute inset-y-0 -right-3 z-20 hidden w-3",
                "cursor-ew-resize md:flex",
                "after:absolute after:inset-y-0 after:left-1/2",
                "after:w-px after:bg-transparent",
                "hover:after:bg-sidebar-border",
                className,
            )}
            {...props}
        />
    );
}

/* ----------------------------------------
   SIDEBAR HEADER
---------------------------------------- */

export type SidebarHeaderProps = NativeProps<"div">;

export function SidebarHeader({
    children,
    class: className,
    ...props
}: SidebarHeaderProps) {
    return (
        <div
            data-sidebar="header"
            class={cn(
                "flex flex-col gap-2 p-3",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   SIDEBAR CONTENT
---------------------------------------- */

export type SidebarContentProps = NativeProps<"div">;

export function SidebarContent({
    children,
    class: className,
    ...props
}: SidebarContentProps) {
    return (
        <div
            data-sidebar="content"
            class={cn(
                "flex min-h-0 flex-1 flex-col gap-2",
                "overflow-auto",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   SIDEBAR FOOTER
---------------------------------------- */

export type SidebarFooterProps = NativeProps<"div">;

export function SidebarFooter({
    children,
    class: className,
    ...props
}: SidebarFooterProps) {
    return (
        <div
            data-sidebar="footer"
            class={cn(
                "flex flex-col gap-2 p-3",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   SIDEBAR SEPARATOR
---------------------------------------- */

export type SidebarSeparatorProps = NativeProps<"hr">;

export function SidebarSeparator({
    class: className,
    ...props
}: SidebarSeparatorProps) {
    return (
        <hr
            data-sidebar="separator"
            class={cn(
                "mx-3 border-0 border-t border-sidebar-border",
                className,
            )}
            {...props}
        />
    );
}

/* ----------------------------------------
   SIDEBAR GROUP
---------------------------------------- */

export type SidebarGroupProps = NativeProps<"div">;

export function SidebarGroup({
    children,
    class: className,
    ...props
}: SidebarGroupProps) {
    return (
        <div
            data-sidebar="group"
            class={cn(
                "relative flex w-full min-w-0 flex-col p-2",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   SIDEBAR GROUP LABEL
---------------------------------------- */

export type SidebarGroupLabelProps = NativeProps<"div">;

export function SidebarGroupLabel({
    children,
    class: className,
    attrs,
    ...props
}: SidebarGroupLabelProps) {
    return (
        <div
            data-sidebar="group-label"
            attrs={mergeAttrs(attrs, {
                "x-show": "!collapsed || isMobile",
            })}
            class={cn(
                "flex h-8 shrink-0 items-center rounded-md px-2",
                "text-xs font-medium text-sidebar-foreground/70",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   SIDEBAR GROUP ACTION
---------------------------------------- */

export type SidebarGroupActionProps = NativeProps<"button">;

export function SidebarGroupAction({
    children,
    class: className,
    attrs,
    type = "button",
    ...props
}: SidebarGroupActionProps) {
    return (
        <button
            type={type}
            data-sidebar="group-action"
            attrs={mergeAttrs(attrs, {
                "x-show": "!collapsed || isMobile",
            })}
            class={cn(
                "absolute right-3 top-3 flex size-5 items-center justify-center",
                "rounded-md text-muted-foreground transition-colors",
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                className,
            )}
            {...props}
        >
            {children}
        </button>
    );
}

/* ----------------------------------------
   SIDEBAR GROUP CONTENT
---------------------------------------- */

export type SidebarGroupContentProps = NativeProps<"div">;

export function SidebarGroupContent({
    children,
    class: className,
    ...props
}: SidebarGroupContentProps) {
    return (
        <div
            data-sidebar="group-content"
            class={cn(
                "w-full text-sm",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   SIDEBAR MENU
---------------------------------------- */

export type SidebarMenuProps = NativeProps<"ul">;

export function SidebarMenu({
    children,
    class: className,
    ...props
}: SidebarMenuProps) {
    return (
        <ul
            data-sidebar="menu"
            class={cn(
                "flex w-full min-w-0 flex-col gap-1",
                className,
            )}
            {...props}
        >
            {children}
        </ul>
    );
}

/* ----------------------------------------
   SIDEBAR MENU ITEM
---------------------------------------- */

export type SidebarMenuItemProps = NativeProps<"li">;

export function SidebarMenuItem({
    children,
    class: className,
    ...props
}: SidebarMenuItemProps) {
    return (
        <li
            data-sidebar="menu-item"
            class={cn(
                "group/menu-item relative min-w-0",
                className,
            )}
            {...props}
        >
            {children}
        </li>
    );
}

/* ----------------------------------------
   SIDEBAR MENU BUTTON
---------------------------------------- */

export type SidebarMenuButtonProps = NativeProps<"a"> & {
    isActive?: boolean;
    tooltip?: string;
    size?: "default" | "sm" | "lg";
};

export function SidebarMenuButton({
    children,
    isActive = false,
    tooltip,
    size = "default",
    class: className,
    attrs,
    ...props
}: SidebarMenuButtonProps) {
    return (
        <a
            data-sidebar="menu-button"
            data-active={isActive}
            data-size={size}
            aria-current={isActive ? "page" : undefined}
            title={tooltip}
            attrs={mergeAttrs(attrs, {
                "x-bind:class": "{ 'justify-center px-2': collapsed && !isMobile }",
            })}
            class={cn(
                "peer/menu-button flex w-full min-w-0 items-center gap-2",
                "overflow-hidden rounded-md px-2 text-left outline-none",
                "text-sidebar-foreground transition-colors",
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                "data-[active=true]:bg-sidebar-accent",
                "data-[active=true]:font-medium",
                "data-[active=true]:text-sidebar-accent-foreground",
                size === "default" ? "h-9 text-sm" : undefined,
                size === "sm" ? "h-7 text-xs" : undefined,
                size === "lg" ? "h-12 text-sm" : undefined,
                className,
            )}
            {...props}
        >
            {children}
        </a>
    );
}

/* ----------------------------------------
   SIDEBAR MENU ACTION
---------------------------------------- */

export type SidebarMenuActionProps = NativeProps<"button">;

export function SidebarMenuAction({
    children,
    class: className,
    attrs,
    type = "button",
    ...props
}: SidebarMenuActionProps) {
    return (
        <button
            type={type}
            data-sidebar="menu-action"
            attrs={mergeAttrs(attrs, {
                "x-show": "!collapsed || isMobile",
            })}
            class={cn(
                "absolute right-1 top-1.5 flex size-6 items-center justify-center",
                "rounded-md text-muted-foreground transition-colors",
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                className,
            )}
            {...props}
        >
            {children}
        </button>
    );
}

/* ----------------------------------------
   SIDEBAR MENU BADGE
---------------------------------------- */

export type SidebarMenuBadgeProps = NativeProps<"span">;

export function SidebarMenuBadge({
    children,
    class: className,
    attrs,
    ...props
}: SidebarMenuBadgeProps) {
    return (
        <span
            data-sidebar="menu-badge"
            attrs={mergeAttrs(attrs, {
                "x-show": "!collapsed || isMobile",
            })}
            class={cn(
                "ml-auto flex h-5 min-w-5 items-center justify-center",
                "rounded-md bg-sidebar-accent px-1 text-xs font-medium",
                "text-sidebar-accent-foreground",
                className,
            )}
            {...props}
        >
            {children}
        </span>
    );
}

/* ----------------------------------------
   SIDEBAR MENU SUB
---------------------------------------- */

export type SidebarMenuSubProps = NativeProps<"ul">;

export function SidebarMenuSub({
    children,
    class: className,
    attrs,
    ...props
}: SidebarMenuSubProps) {
    return (
        <ul
            data-sidebar="menu-sub"
            attrs={mergeAttrs(attrs, {
                "x-show": "!collapsed || isMobile",
            })}
            class={cn(
                "mx-3.5 flex min-w-0 flex-col gap-1",
                "border-l border-sidebar-border px-2.5 py-1",
                className,
            )}
            {...props}
        >
            {children}
        </ul>
    );
}

/* ----------------------------------------
   SIDEBAR MENU SUB ITEM
---------------------------------------- */

export type SidebarMenuSubItemProps = NativeProps<"li">;

export function SidebarMenuSubItem({
    children,
    class: className,
    ...props
}: SidebarMenuSubItemProps) {
    return (
        <li
            data-sidebar="menu-sub-item"
            class={cn(
                "relative min-w-0",
                className,
            )}
            {...props}
        >
            {children}
        </li>
    );
}

/* ----------------------------------------
   SIDEBAR MENU SUB BUTTON
---------------------------------------- */

export type SidebarMenuSubButtonProps = NativeProps<"a"> & {
    isActive?: boolean;
    size?: "sm" | "md";
};

export function SidebarMenuSubButton({
    children,
    isActive = false,
    size = "md",
    class: className,
    ...props
}: SidebarMenuSubButtonProps) {
    return (
        <a
            data-sidebar="menu-sub-button"
            data-active={isActive}
            aria-current={isActive ? "page" : undefined}
            class={cn(
                "flex min-w-0 items-center gap-2 overflow-hidden",
                "rounded-md px-2 text-sidebar-foreground/70 outline-none",
                "transition-colors",
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                "focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                "data-[active=true]:bg-sidebar-accent",
                "data-[active=true]:text-sidebar-accent-foreground",
                size === "sm" ? "h-7 text-xs" : undefined,
                size === "md" ? "h-8 text-sm" : undefined,
                className,
            )}
            {...props}
        >
            {children}
        </a>
    );
}

/* ----------------------------------------
   SIDEBAR INPUT
---------------------------------------- */

export type SidebarInputProps = NativeProps<"input">;

export function SidebarInput({
    class: className,
    attrs,
    ...props
}: SidebarInputProps) {
    return (
        <input
            data-sidebar="input"
            attrs={mergeAttrs(attrs, {
                "x-show": "!collapsed || isMobile",
            })}
            class={cn(
                "h-9 w-full min-w-0 rounded-md border border-sidebar-border",
                "bg-transparent px-3 text-sm text-sidebar-foreground outline-none",
                "placeholder:text-muted-foreground",
                "focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                className,
            )}
            {...props}
        />
    );
}

/* ----------------------------------------
   SIDEBAR MENU SKELETON
---------------------------------------- */

export type SidebarMenuSkeletonProps = NativeProps<"div"> & {
    showIcon?: boolean;
};

export function SidebarMenuSkeleton({
    showIcon = false,
    class: className,
    ...props
}: SidebarMenuSkeletonProps) {
    return (
        <div
            data-sidebar="menu-skeleton"
            class={cn(
                "flex h-9 items-center gap-2 rounded-md px-2",
                className,
            )}
            {...props}
        >
            {showIcon && (
                <div class="size-4 shrink-0 animate-pulse rounded-md bg-sidebar-accent" />
            )}

            <div class="h-4 max-w-[70%] flex-1 animate-pulse rounded-md bg-sidebar-accent" />
        </div>
    );
}