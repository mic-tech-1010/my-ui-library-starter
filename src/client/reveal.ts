import { revealPreset } from "../components/utils/reveal-presets";
import type {
  RevealKeyframe,
  RevealPresetDefinition,
  RevealTrigger,
} from "../components/utils/reveal-types";

type RevealRuntimeOptions = {
  animation?: string;
  duration?: number;
  delay?: number;
  distance?: number;
  threshold?: number;
  once?: boolean;
  easing?: string;
  direction?: "up" | "down" | "left" | "right";
  scale?: number;
  opacity?: number;
  blur?: number;
  rootMargin?: string;
  trigger?: RevealTrigger;
  reducedMotion?: "respect" | "instant" | "allow";
  rotation?: number;
  from?: RevealKeyframe;
  to?: RevealKeyframe;
};

type AlpineLike = {
  data: (
    name: string,
    callback: (options?: RevealRuntimeOptions) => Record<string, unknown>,
  ) => void;
};

const customPresets = new Map<string, RevealPresetDefinition>();

export function registerRevealPreset(
  name: string,
  from: RevealKeyframe,
  to: RevealKeyframe,
) {
  customPresets.set(name, { from, to });
}

function mergeKeyframes(
  base: RevealKeyframe,
  override?: RevealKeyframe,
): RevealKeyframe {
  return override ? { ...base, ...override } : base;
}

function readProviderDefaults(element: HTMLElement): RevealRuntimeOptions {
  const provider = element.closest("[data-reveal-provider]");
  if (!provider) return {};

  try {
    return JSON.parse(
      provider.getAttribute("data-reveal-defaults") || "{}",
    ) as RevealRuntimeOptions;
  } catch {
    return {};
  }
}

function readGroupDelay(element: HTMLElement): number | null {
  const group = element.closest("[data-reveal-group]");
  if (!group) return null;

  const siblings = Array.from(group.children).filter((child) =>
    child.hasAttribute("data-reveal"),
  );
  const index = siblings.indexOf(element);
  if (index < 0) return null;

  const stagger = Number(group.getAttribute("data-reveal-stagger") ?? 100);
  const initialDelay = Number(group.getAttribute("data-reveal-delay") ?? 0);
  const reverse = group.getAttribute("data-reveal-reverse") === "true";
  const maxDelay = Number(group.getAttribute("data-reveal-max-delay") ?? 1000);
  const position = reverse ? siblings.length - 1 - index : index;

  return initialDelay + Math.min(maxDelay, Math.max(0, position * stagger));
}

function applyKeyframe(element: HTMLElement, keyframe: RevealKeyframe) {
  for (const [property, value] of Object.entries(keyframe)) {
    const cssProperty =
      property === "transformOrigin"
        ? "transform-origin"
        : property.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
    element.style.setProperty(cssProperty, String(value));
  }
}

export function registerReveal(Alpine: AlpineLike) {
  Alpine.data("reveal", (localOptions: RevealRuntimeOptions = {}) => {
    let activeAnimation: Animation | undefined;
    let completed = false;

    return {
      init() {
        const element = this.$el as HTMLElement;
        const resolved = {
          ...readProviderDefaults(element),
          ...localOptions,
        };
        const groupDelay = readGroupDelay(element);
        const reducedMotion = resolved.reducedMotion ?? "respect";
        const shouldReduceMotion =
          reducedMotion === "instant"
            ? true
            : reducedMotion === "allow"
              ? false
              : window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const distance = resolved.distance ?? 32;
        const scale = resolved.scale ?? 0.95;
        const opacity = resolved.opacity ?? 0;
        const blur = resolved.blur ?? 8;
        const rotation = resolved.rotation ?? 10;
        const custom = customPresets.get(resolved.animation ?? "fade");
        const preset = custom
          ? custom
          : revealPreset(resolved.animation as never, {
              distance,
              scale,
              opacity,
              blur,
              rotation,
              direction: resolved.direction,
            });

        const from = mergeKeyframes(preset.from, resolved.from);
        const to = mergeKeyframes(preset.to, resolved.to);
        const duration = shouldReduceMotion
          ? 0
          : Math.max(0, resolved.duration ?? 700);
        const delay =
          resolved.delay === undefined
            ? groupDelay ?? 0
            : resolved.delay;
        const easing = resolved.easing ?? "ease-out";

        this.play = (reverse = false) => {
          activeAnimation?.cancel();

          if (shouldReduceMotion) {
            applyKeyframe(element, to);
            completed = true;
            return;
          }

          const start = reverse ? to : from;
          const end = reverse ? from : to;
          applyKeyframe(element, start);

          element.classList.remove("reveal-pending");
          element.removeAttribute("data-reveal-pending");
          element.style.setProperty("will-change", "transform, opacity, filter");

          if (duration === 0) {
            applyKeyframe(element, end);
            element.style.removeProperty("will-change");
            completed = true;
            return;
          }

          activeAnimation = element.animate([start, end], {
            duration,
            delay,
            easing,
            fill: "both",
          });

          activeAnimation.onfinish = () => {
            activeAnimation?.cancel();
            activeAnimation = undefined;
            applyKeyframe(element, end);
            element.style.removeProperty("will-change");
            completed = true;
          };
        };

        this.reset = () => {
          activeAnimation?.cancel();
          activeAnimation = undefined;
          applyKeyframe(element, from);
          element.classList.add("reveal-pending");
          element.setAttribute("data-reveal-pending", "");
          completed = false;
        };

        if (shouldReduceMotion) {
          applyKeyframe(element, to);
        } else if (resolved.trigger === "leave") {
          applyKeyframe(element, to);
        }

        this.enter = () => {
          if (resolved.once !== false && completed) return;
          this.play(false);
        };

        this.leave = () => {
          if (resolved.trigger === "leave" || resolved.trigger === "both") {
            this.play(true);
          } else if (resolved.once === false) {
            this.reset();
          }
        };
      },

      destroy() {
        activeAnimation?.cancel();
      },
    };
  });
}
