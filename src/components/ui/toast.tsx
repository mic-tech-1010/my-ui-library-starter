import { Html } from "@elysia/html";
import { cn, mergeAttrs, type NativeProps } from "../utils";

/* ----------------------------------------
   TYPES
---------------------------------------- */

export type ToastVariant =
  | "default"
  | "success"
  | "info"
  | "warning"
  | "destructive"
  | "loading";

export type ToastAction = {
  label: string;
  onClick: () => void;
};

export type ToastOptions = {
  id?: string;
  title?: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
  action?: ToastAction;
};

export type ToastTriggerOptions = Omit<ToastOptions, "action">;

export type ToastPromiseMessages<T> = {
  loading: string | ToastOptions;
  success: string | ToastOptions | ((data: T) => string | ToastOptions);
  error: string | ToastOptions | ((error: unknown) => string | ToastOptions);
};

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type ToastDetail = {
  id: string;
  title?: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
  action?: ToastAction;
};

export type ToasterProps = NativeProps<"div"> & {
  duration?: number;
  position?: ToastPosition;
  limit?: number;
};

/* ----------------------------------------
   EVENT DISPATCHER
---------------------------------------- */

function dispatch(event: string, detail?: unknown) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent(event, { detail })
  );
}

function createId() {
  return globalThis.crypto?.randomUUID?.()
    ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function normalizeOptions(
  options: string | ToastOptions
): ToastOptions {
  return typeof options === "string"
    ? { title: options }
    : options;
}

/* ----------------------------------------
   TOAST API
---------------------------------------- */

function createToast(
  options: string | ToastOptions,
  variant: ToastVariant = "default"
) {
  const normalized = normalizeOptions(options);
  const id = normalized.id ?? createId();

  dispatch("notify", {
    ...normalized,
    id,
    variant: normalized.variant ?? variant,
  });

  return id;
}

export const toast = Object.assign(
  (options: string | ToastOptions) =>
    createToast(options),

  {
    success: (options: string | ToastOptions) =>
      createToast(options, "success"),

    error: (options: string | ToastOptions) =>
      createToast(options, "destructive"),

    info: (options: string | ToastOptions) =>
      createToast(options, "info"),

    warning: (options: string | ToastOptions) =>
      createToast(options, "warning"),

    loading: (options: string | ToastOptions) =>
      createToast(options, "loading"),

    /* ----------------------------------------
       ALPINE CLICK WRAPPER
    ---------------------------------------- */

    onClick(
      options: string | ToastTriggerOptions,
      variant: ToastVariant = "default"
    ) {
      const normalized = typeof options === "string"
        ? { title: options }
        : options;

      const detail = {
        ...normalized,
        variant: normalized.variant ?? variant,
      };

      return {
        "x-on:click": `$dispatch('notify', ${JSON.stringify(detail)})`,
      };
    },

    /* ----------------------------------------
       DISMISS
    ---------------------------------------- */

    dismiss(id?: string) {
      dispatch("notify-dismiss", { id });
    },

    /* ----------------------------------------
       UPDATE
    ---------------------------------------- */

    update(id: string, options: Partial<ToastOptions>) {
      dispatch("notify-update", { id, ...options });
    },

    /* ----------------------------------------
       PROMISE
    ---------------------------------------- */

    async promise<T>(
      promise: Promise<T>,
      messages: ToastPromiseMessages<T>
    ): Promise<T> {
      const loading = normalizeOptions(messages.loading);

      const id = createToast({
        ...loading,
        variant: "loading",
        duration: 0,
      });

      try {
        const result = await promise;

        const success = typeof messages.success === "function"
          ? messages.success(result)
          : messages.success;

        const options = normalizeOptions(success);

        toast.update(id, {
          ...options,
          variant: "success",
          duration: options.duration ?? 5000,
        });

        return result;
      } catch (error) {
        const failure = typeof messages.error === "function"
          ? messages.error(error)
          : messages.error;

        const options = normalizeOptions(failure);

        toast.update(id, {
          ...options,
          variant: "destructive",
          duration: options.duration ?? 5000,
        });

        throw error;
      }
    },
  }
);

/* ----------------------------------------
   POSITIONS
---------------------------------------- */

const positions: Record<ToastPosition, string> = {
  "top-left": "top-0 left-0",
  "top-center": "top-0 left-1/2 -translate-x-1/2",
  "top-right": "top-0 right-0",
  "bottom-left": "bottom-0 left-0",
  "bottom-center": "bottom-0 left-1/2 -translate-x-1/2",
  "bottom-right": "bottom-0 right-0",
};

/* ----------------------------------------
   TOASTER
---------------------------------------- */

export function Toaster({
  children,
  class: className,
  attrs,
  duration = 5000,
  position = "bottom-right",
  limit = 5,
  ...props
}: ToasterProps) {
  return (
    <div
      {...props}
      class={cn(
        "pointer-events-none fixed z-50 flex w-full max-w-sm flex-col gap-2 p-4",
        positions[position],
        className
      )}
      attrs={mergeAttrs(attrs, {
        "x-data": `{
          toasts: [],
          defaultDuration: ${duration},
          toastLimit: ${limit},

          addToast(detail = {}) {
            const id = detail.id ?? (Date.now() + Math.random());

            const toast = {
              ...detail,
              id,
              variant: detail.variant ?? 'default',
              duration: detail.duration ?? this.defaultDuration,
              removing: false,
              timer: null
            };

            const existing = this.toasts.find(item => item.id === id);

            if (existing) return;

            while (this.toasts.length >= this.toastLimit) {
              const oldest = this.toasts.shift();
              if (oldest?.timer) clearTimeout(oldest.timer);
            }

            this.toasts.push(toast);
            this.startTimer(toast);
          },

          startTimer(toast) {
            if (toast.duration <= 0) return;

            toast.timer = setTimeout(() => {
              this.dismissToast(toast.id);
            }, toast.duration);
          },

          dismissToast(id) {
            if (id === undefined) {
              this.toasts.forEach(toast => {
                if (toast.timer) clearTimeout(toast.timer);
              });

              this.toasts = [];
              return;
            }

            const toast = this.toasts.find(item => item.id === id);

            if (!toast || toast.removing) return;

            if (toast.timer) clearTimeout(toast.timer);

            toast.removing = true;

            setTimeout(() => {
              this.toasts = this.toasts.filter(item => item.id !== id);
            }, 200);
          },

          updateToast(detail = {}) {
            const toast = this.toasts.find(item => item.id === detail.id);

            if (!toast) return;

            if (toast.timer) clearTimeout(toast.timer);

            Object.assign(toast, detail, {
              removing: false,
              timer: null
            });

            this.startTimer(toast);
          }
        }`,

        "x-on:notify.window": "addToast($event.detail)",
        "x-on:notify-update.window": "updateToast($event.detail)",
        "x-on:notify-dismiss.window": "dismissToast($event.detail?.id)",
      })}
    >
      <template x-for="toast in toasts" x-bind:key="toast.id">
        <div
          x-cloak
          x-show="!toast.removing"
          x-transition:enter="transition duration-300 ease-out"
          x-transition:enter-start="translate-y-2 opacity-0"
          x-transition:enter-end="translate-y-0 opacity-100"
          x-transition:leave="transition duration-200 ease-in"
          x-transition:leave-start="translate-y-0 opacity-100"
          x-transition:leave-end="translate-y-2 opacity-0"
          class="pointer-events-auto relative flex w-full items-start justify-between gap-4 rounded-(--radius) border bg-popover p-4 text-popover-foreground shadow-lg"
          x-bind:class="{
            'border-border': toast.variant === 'default' || toast.variant === 'loading',
            'border-success': toast.variant === 'success',
            'border-info': toast.variant === 'info',
            'border-warning': toast.variant === 'warning',
            'border-destructive': toast.variant === 'destructive'
          }"
          x-bind:role="toast.variant === 'destructive' ? 'alert' : 'status'"
        >
          <div class="grid min-w-0 flex-1 gap-1">
            <h3
              x-cloak
              x-show="toast.title"
              class="text-sm font-semibold"
              x-bind:class="{
                'text-success': toast.variant === 'success',
                'text-info': toast.variant === 'info',
                'text-warning': toast.variant === 'warning',
                'text-destructive': toast.variant === 'destructive'
              }"
              x-text="toast.title"
            ></h3>

            <p
              x-cloak
              x-show="toast.description"
              class="text-sm text-muted-foreground"
              x-text="toast.description"
            ></p>

            <button
              x-cloak
              x-show="toast.action"
              type="button"
              class="mt-2 w-fit text-sm font-medium text-primary hover:underline"
              x-on:click="toast.action?.onClick?.()"
              x-text="toast.action?.label"
            ></button>
          </div>

          <button
            type="button"
            aria-label="Close notification"
            class="shrink-0 rounded-sm text-muted-foreground opacity-70 transition hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            x-on:click="dismissToast(toast.id)"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="size-4"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
      </template>

      {children}
    </div>
  );
}