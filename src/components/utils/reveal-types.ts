export const revealAnimationNames = [
  "none",
  "fade",
  "fade-up",
  "fade-down",
  "fade-left",
  "fade-right",
  "zoom-in",
  "zoom-out",
  "zoom-up",
  "zoom-down",
  "slide-up",
  "slide-down",
  "slide-left",
  "slide-right",
  "blur",
  "blur-up",
  "flip-up",
  "flip-down",
  "rotate",
  "rotate-up",
  "rotate-down",
] as const;

export type RevealAnimationPreset = (typeof revealAnimationNames)[number];
export type RevealAnimationName = RevealAnimationPreset | (string & {});
export type RevealDirection = "up" | "down" | "left" | "right";
export type RevealTrigger = "enter" | "leave" | "both";
export type RevealReducedMotion = "respect" | "instant" | "allow";

export type RevealKeyframe = Record<string, string | number>;

export type RevealDefaults = {
  animation?: RevealAnimationName;
  duration?: number;
  delay?: number;
  distance?: number;
  rotation?: number;
  threshold?: number;
  once?: boolean;
  easing?: string;
  direction?: RevealDirection;
  scale?: number;
  opacity?: number;
  blur?: number;
  rootMargin?: string;
  trigger?: RevealTrigger;
  reducedMotion?: RevealReducedMotion;
};

export type RevealPresetDefinition = {
  from: RevealKeyframe;
  to: RevealKeyframe;
};
