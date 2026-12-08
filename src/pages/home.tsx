import { Html } from "@elysia/html";
import { Layout } from "../layout/layout";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";

export function HomePage() {
  return (
    <Layout
      title="Elysia Starter"
      description="A minimal Bun, Elysia, KitaJS, Alpine, HTMX, and Tailwind starter."
    >
      <section class="mx-auto max-w-5xl px-6 py-16">
        <div class="max-w-2xl space-y-5">
          <p class="text-sm font-medium text-primary">Elysia starter</p>
          <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">
            Build a website on a clean foundation.
          </h1>
          <p class="text-lg leading-8 text-muted-foreground">
            This starter combines Elysia and KitaJS with the existing UI library,
            Alpine, HTMX, and Tailwind CSS.
          </p>
          <Button>Get started</Button>
        </div>

        <Card class="mt-10 max-w-2xl">
          <CardHeader>
            <CardTitle>Ready for pages</CardTitle>
            <CardDescription>
              Add page components under src/pages/ and routes under src/routes/.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p class="text-sm text-muted-foreground">
              Import components directly from src/components/ui and extend this page
              using the same KitaJS and Tailwind conventions.
            </p>
          </CardContent>
        </Card>
      </section>
    </Layout>
  );
}
