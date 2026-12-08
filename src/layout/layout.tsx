import { Html } from "@elysia/html";
import { Toaster } from "../components/ui/toast";

type LayoutProps = {
  title: string;
  description: string;
  children: any;
};

export function Layout({ title, description, children }: LayoutProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <script>
          {`
            (() => {
              const storedTheme = localStorage.getItem("theme");
              const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
              document.documentElement.classList.toggle(
                "dark",
                storedTheme ? storedTheme === "dark" : prefersDark
              );
            })();
          `}
        </script>
        <link rel="stylesheet" href="/public/css/styles.css" />
        <script defer src="/public/js/index.js"></script>
      </head>
      <body>
        <div class="bg-foreground px-4 py-2 text-center text-xs text-background">
          Complimentary shipping on orders over $75
        </div>
        <header class="border-b border-border bg-background">
          <nav class="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-6">
            <a href="/" class="text-lg font-semibold tracking-[0.14em] text-foreground">
              FIELDNOTES<span class="text-primary">.</span>
            </a>
            <div class="hidden items-center gap-7 text-sm text-muted-foreground sm:flex">
              <a href="/#new-arrivals" class="transition-colors hover:text-foreground">Shop all</a>
              <a href="/#new-arrivals" class="transition-colors hover:text-foreground">New arrivals</a>
              <a href="/#our-approach" class="transition-colors hover:text-foreground">Our approach</a>
            </div>
            <a
              href="/#new-arrivals"
              class="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
              aria-label="Browse the collection"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-5"
                aria-hidden="true"
              >
                <path d="M5 8h14l1 12H4L5 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span class="hidden sm:inline">Explore</span>
            </a>
          </nav>
        </header>
        <main>
          <Toaster position="bottom-right" duration={5000} limit={5} />
          {children}
        </main>
      </body>
    </html>
  );
}
