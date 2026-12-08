import { Html } from "@elysia/html";
import { cn, mergeAttrs, type NativeProps } from "../utils";

/* ----------------------------------------
   FILE INPUT
---------------------------------------- */

export type FileInputProps = NativeProps<"div"> & {
  disabled?: boolean;
};

export function FileInput({
  children,
  class: className,
  disabled = false,
  attrs,
  ...props
}: FileInputProps) {
  return (
    <div
      {...props}
      class={cn("flex w-full flex-col gap-1", className)}
      attrs={mergeAttrs(attrs, {
        "x-data": "{ dragging: false }",
      })}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   FILE INPUT LABEL
---------------------------------------- */

export type FileInputLabelProps = NativeProps<"span">;

export function FileInputLabel({
  children,
  class: className,
  ...props
}: FileInputLabelProps) {
  return (
    <span
      {...props}
      class={cn("w-fit pl-0.5 text-sm font-medium text-foreground", className)}
    >
      {children}
    </span>
  );
}

/* ----------------------------------------
   FILE INPUT DROPZONE
---------------------------------------- */

export type FileInputDropzoneProps = NativeProps<"div"> & {
  disabled?: boolean;
};

export function FileInputDropzone({
  children,
  class: className,
  disabled = false,
  attrs,
  ...props
}: FileInputDropzoneProps) {
  return (
    <div
      {...props}
      class={cn(
        "flex w-full flex-col items-center justify-center gap-2",
        "rounded-(--radius) border border-dashed border-border p-8",
        "text-center text-foreground transition-colors",
       disabled ? undefined : "hover:bg-muted/40",
        disabled ? "pointer-events-none opacity-50" : undefined,
        className
      )}
      attrs={mergeAttrs(attrs, {
        "x-bind:class": "{ 'border-primary bg-primary/5': dragging }",
        "x-on:dragover.prevent": disabled ? undefined : "dragging = true",
        "x-on:dragleave.prevent": disabled ? undefined : "dragging = false",
        "x-on:drop.prevent": disabled
          ? undefined
          : "dragging = false; $refs.fileInput.files = $event.dataTransfer.files; $refs.fileInput.dispatchEvent(new Event('change', { bubbles: true }))",
      })}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   FILE INPUT ICON
---------------------------------------- */

export type FileInputIconProps = NativeProps<"svg">;

export function FileInputIcon({
  class: className,
  ...props
}: FileInputIconProps) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      class={cn("size-12 opacity-75", className)}
    >
      <path
        fill-rule="evenodd"
        d="M10.5 3.75a6 6 0 0 0-5.98 6.496A5.25 5.25 0 0 0 6.75 20.25H18a4.5 4.5 0 0 0 2.206-8.423 3.75 3.75 0 0 0-4.133-4.303A6.001 6.001 0 0 0 10.5 3.75Zm2.03 5.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 1 0 1.06 1.06l1.72-1.72v4.94a.75.75 0 0 0 1.5 0v-4.94l1.72 1.72a.75.75 0 1 0 1.06-1.06l-3-3Z"
        clip-rule="evenodd"
      />
    </svg>
  );
}

/* ----------------------------------------
   FILE INPUT TRIGGER
---------------------------------------- */

export type FileInputTriggerProps = NativeProps<"label"> & {
  inputId: string;
  disabled?: boolean;
};

export function FileInputTrigger({
  children,
  inputId,
  disabled = false,
  class: className,
  ...props
}: FileInputTriggerProps) {
  return (
    <label
      {...props}
      for={inputId}
      class={cn(
        "cursor-pointer font-medium text-primary",
        "focus-within:underline",
        disabled ? "pointer-events-none opacity-50" : undefined,
        className
      )}
    >
      {children}
    </label>
  );
}

/* ----------------------------------------
   FILE INPUT FIELD
---------------------------------------- */

export type FileInputFieldProps = NativeProps<"input"> & {
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  maxSize?: number;
};

export function FileInputField({
  class: className,
  accept,
  multiple = false,
  disabled = false,
  maxSize,
  attrs,
  ...props
}: FileInputFieldProps) {
  return (
    <input
      {...props}
      type="file"
      id={props.id ?? "file-input"}
      accept={accept}
      multiple={multiple}
      disabled={disabled}
      class={cn("sr-only", className)}
      attrs={mergeAttrs(attrs, {
        "x-ref": "fileInput",
        "x-on:change": maxSize
          ? `$el.files = Array.from($el.files).filter(file => file.size <= ${maxSize});`
          : undefined,
      })}
    />
  );
}

/* ----------------------------------------
   FILE INPUT HINT
---------------------------------------- */

export type FileInputHintProps = NativeProps<"small">;

export function FileInputHint({
  children,
  class: className,
  ...props
}: FileInputHintProps) {
  return (
    <small
      {...props}
      class={cn("text-xs text-muted-foreground", className)}
    >
      {children}
    </small>
  );
}