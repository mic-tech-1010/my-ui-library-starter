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
        <header class="border-b border-border bg-background">
          <nav class="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
            <a href="/" class="font-semibold text-foreground">Starter</a>
            <a href="/" class="text-sm text-muted-foreground hover:text-foreground">Home</a>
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
