import { Html } from "@elysia/html";
import { cn, type NativeProps } from "../utils";

/* ----------------------------------------
   CAROUSEL ROOT
---------------------------------------- */

export type CarouselProps = NativeProps<"div"> & {
    autoplay?: boolean;
    interval?: number;
    loop?: boolean;
    pauseOnHover?: boolean;
};

export function Carousel({
    children,
    class: className,
    autoplay = false,
    interval = 4000,
    loop = true,
    pauseOnHover = false,
    ...props
}: CarouselProps) {
    return (
        <div
            role="region"
            aria-roledescription="carousel"
            class={cn(
                "relative w-full overflow-hidden",
                className,
            )}
            attrs={{
                "x-data": `{
                    currentSlideIndex: 0,
                    autoplay: ${autoplay},
                    interval: ${Math.max(1000, interval)},
                    loop: ${loop},

                    isPaused: false,
                    isHovering: false,

                    autoplayTimer: null,
                    slidesObserver: null,

                    get slideCount() {
                        return this.$refs.slides?.children.length ?? 0;
                    },

                    previous() {
                        if (this.slideCount <= 1) return;

                        if (this.currentSlideIndex > 0) {
                            this.currentSlideIndex--;
                        } else if (this.loop) {
                            this.currentSlideIndex = this.slideCount - 1;
                        } else {
                            return;
                        }

                        this.resetAutoplay();
                    },

                    next() {
                        if (this.slideCount <= 1) return;

                        if (this.currentSlideIndex < this.slideCount - 1) {
                            this.currentSlideIndex++;
                        } else if (this.loop) {
                            this.currentSlideIndex = 0;
                        } else {
                            return;
                        }

                        this.resetAutoplay();
                    },

                    advance() {
                        if (this.slideCount <= 1) return;

                        if (this.currentSlideIndex < this.slideCount - 1) {
                            this.currentSlideIndex++;
                        } else if (this.loop) {
                            this.currentSlideIndex = 0;
                        } else {
                            this.stopAutoplay();
                        }
                    },

                    goTo(index) {
                        if (index >= 0 && index < this.slideCount) {
                            this.currentSlideIndex = index;
                            this.resetAutoplay();
                        }
                    },

                    startAutoplay() {
                        if (!this.autoplay || this.slideCount <= 1) {
                            return;
                        }

                        this.stopAutoplay();

                        this.autoplayTimer = setInterval(() => {
                            if (!this.isPaused && !this.isHovering) {
                                this.advance();
                            }
                        }, this.interval);
                    },

                    stopAutoplay() {
                        if (this.autoplayTimer !== null) {
                            clearInterval(this.autoplayTimer);
                            this.autoplayTimer = null;
                        }
                    },

                    resetAutoplay() {
                        if (this.autoplay) {
                            this.startAutoplay();
                        }
                    },

                    observeSlides() {
                        const slides = this.$refs.slides;

                        if (!slides || typeof MutationObserver === 'undefined') {
                            return;
                        }

                        this.slidesObserver = new MutationObserver(() => {
                            this.$nextTick(() => {
                                this.currentSlideIndex = 0;
                                this.startAutoplay();
                            });
                        });

                        this.slidesObserver.observe(slides, {
                            childList: true
                        });
                    },

                    init() {
                        this.$nextTick(() => {
                            this.observeSlides();
                            this.startAutoplay();
                        });
                    },

                    destroy() {
                        this.stopAutoplay();

                        if (this.slidesObserver) {
                            this.slidesObserver.disconnect();
                            this.slidesObserver = null;
                        }
                    }
                }`,

                "x-on:mouseenter": pauseOnHover
                    ? "isHovering = true"
                    : undefined,

                "x-on:mouseleave": pauseOnHover
                    ? "isHovering = false"
                    : undefined,
            }}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   CAROUSEL CONTENT
---------------------------------------- */

export type CarouselContentProps = NativeProps<"div"> & {
    aspectRatio?: string;
};

export function CarouselContent({
    children,
    class: className,
    aspectRatio,
    ...props
}: CarouselContentProps) {
    return (
        <div
            x-ref="slides"
            class={cn(
                "relative w-full",
                aspectRatio && `aspect-[${aspectRatio}]`,
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   CAROUSEL ITEM
---------------------------------------- */

export type CarouselItemProps = NativeProps<"div"> & {
    index: number;
};

export function CarouselItem({
    children,
    index,
    class: className,
    ...props
}: CarouselItemProps) {
    return (
        <div
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${index + 1}`}
            class={cn(
                "absolute inset-0",
                className,
            )}
            attrs={{
                "x-cloak": true,
                "x-show": `currentSlideIndex === ${index}`,
                "x-transition.opacity.duration.500ms": true,
            }}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   CAROUSEL NAVIGATION BUTTON BASE
---------------------------------------- */

const carouselControlStyles = [
    "inline-flex items-center justify-center",
    "rounded-full border border-border",
    "bg-background/80 text-foreground",
    "shadow-sm backdrop-blur-sm",
    "transition-colors",
    "hover:bg-accent hover:text-accent-foreground",
    "focus-visible:outline-none",
    "focus-visible:ring-2 focus-visible:ring-ring",
    "focus-visible:ring-offset-2",
    "focus-visible:ring-offset-background",
].join(" ");

/* ----------------------------------------
   PREVIOUS BUTTON
---------------------------------------- */

export type CarouselPreviousProps = NativeProps<"button">;

export function CarouselPrevious({
    children,
    class: className,
    ...props
}: CarouselPreviousProps) {
    return (
        <button
            type="button"
            aria-label="Previous slide"
            class={cn(
                "absolute left-4 top-1/2 z-20",
                "-translate-y-1/2",
                carouselControlStyles,
                "p-2",
                className,
            )}
            attrs={{
                "x-on:click": "previous()",
            }}
            {...props}
        >
            {children ?? (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    class="size-5"
                    aria-hidden="true"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m15 18-6-6 6-6"
                    />
                </svg>
            )}
        </button>
    );
}

/* ----------------------------------------
   NEXT BUTTON
---------------------------------------- */

export type CarouselNextProps = NativeProps<"button">;

export function CarouselNext({
    children,
    class: className,
    ...props
}: CarouselNextProps) {
    return (
        <button
            type="button"
            aria-label="Next slide"
            class={cn(
                "absolute right-4 top-1/2 z-20",
                "-translate-y-1/2",
                carouselControlStyles,
                "p-2",
                className,
            )}
            attrs={{
                "x-on:click": "next()",
            }}
            {...props}
        >
            {children ?? (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    class="size-5"
                    aria-hidden="true"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m9 18 6-6-6-6"
                    />
                </svg>
            )}
        </button>
    );
}

/* ----------------------------------------
   CAROUSEL INDICATOR
---------------------------------------- */

export type CarouselIndicatorProps = NativeProps<"button"> & {
    index: number;
};

export function CarouselIndicator({
    index,
    class: className,
    ...props
}: CarouselIndicatorProps) {
    return (
        <button
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            class={cn(
                "size-2.5 rounded-full",
                "bg-muted-foreground/30",
                "transition-colors",
                "hover:bg-muted-foreground/60",
                className,
            )}
            attrs={{
                "x-on:click": `goTo(${index})`,
                "x-bind:class": `currentSlideIndex === ${index}
                    ? 'bg-primary'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/60'`,
                "x-bind:aria-current": `currentSlideIndex === ${index} ? 'true' : 'false'`,
            }}
            {...props}
        />
    );
}

/* ----------------------------------------
   CAROUSEL PLAY / PAUSE
---------------------------------------- */

export type CarouselPlayPauseProps = NativeProps<"button">;

export function CarouselPlayPause({
    children,
    class: className,
    ...props
}: CarouselPlayPauseProps) {
    return (
        <button
            type="button"
            aria-label="Pause carousel"
            class={cn(
                "absolute bottom-4 right-4 z-20",
                carouselControlStyles,
                "p-2",
                className,
            )}
            attrs={{
                "x-on:click": "isPaused = !isPaused",
                "x-bind:aria-label": "isPaused ? 'Play carousel' : 'Pause carousel'",
                "x-bind:aria-pressed": "isPaused",
            }}
            {...props}
        >
            {children ?? (
                <>
                    {/* Play icon */}
                    <svg
                        x-cloak
                        attrs={{
                            "x-show": "isPaused",
                        }}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        class="size-5"
                        aria-hidden="true"
                    >
                        <path
                            fill-rule="evenodd"
                            d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l12.54 6.908c1.295.714 1.295 2.576 0 3.29l-12.54 6.908C6.029 21.803 4.5 20.9 4.5 19.473V5.653Z"
                            clip-rule="evenodd"
                        />
                    </svg>

                    {/* Pause icon */}
                    <svg
                        x-cloak
                        attrs={{
                            "x-show": "!isPaused",
                        }}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        class="size-5"
                        aria-hidden="true"
                    >
                        <path
                            fill-rule="evenodd"
                            d="M6.75 5.25a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-1.5 0V6a.75.75 0 0 1 .75-.75Zm10.5 0A.75.75 0 0 1 18 6v12a.75.75 0 0 1-1.5 0V6a.75.75 0 0 1 .75-.75Z"
                            clip-rule="evenodd"
                        />
                    </svg>
                </>
            )}
        </button>
    );
}