import { Html } from "@elysia/html";
import { Layout } from "../layout/layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Reveal, RevealGroup, RevealProvider } from "../components/ui/reveal";

type ProductKind = "vase" | "lamp" | "tote" | "throw";

const products: {
  name: string;
  category: string;
  price: string;
  note: string;
  kind: ProductKind;
  artClass: string;
}[] = [
  {
    name: "Forma Ceramic Vase",
    category: "Hand-finished stoneware",
    price: "$48",
    note: "Bestseller",
    kind: "vase",
    artClass: "bg-[#eee8df]",
  },
  {
    name: "Sunday Table Lamp",
    category: "A softer kind of light",
    price: "$126",
    note: "Just arrived",
    kind: "lamp",
    artClass: "bg-[#e7e8e1]",
  },
  {
    name: "Everyday Market Tote",
    category: "Heavyweight organic cotton",
    price: "$32",
    note: "Everyday essential",
    kind: "tote",
    artClass: "bg-[#f0e4dc]",
  },
  {
    name: "Cloudline Woven Throw",
    category: "Cotton and linen blend",
    price: "$89",
    note: "Small-batch",
    kind: "throw",
    artClass: "bg-[#e2e8e3]",
  },
];

function ProductArtwork({
  kind,
  name,
}: {
  kind: ProductKind;
  name: string;
}) {
  return (
    <svg
      viewBox="0 0 240 220"
      role="img"
      aria-label={name}
      class="h-52 w-full"
      fill="none"
    >
      <ellipse cx="120" cy="188" rx="66" ry="9" fill="#22231F" opacity=".08" />
      {kind === "vase" && (
        <>
          <path d="M108 49h24l-3 24c0 11 22 23 25 43l7 49c2 14-9 24-23 24h-36c-14 0-25-10-23-24l7-49c3-20 25-32 25-43l-3-24Z" fill="#B87355" />
          <path d="M108 49h24l-1 12h-22l-1-12Z" fill="#8F503C" />
          <path d="M91 125c18 8 40 8 58 0" stroke="#D99C7F" stroke-width="3" opacity=".8" />
        </>
      )}
      {kind === "lamp" && (
        <>
          <path d="M77 72c8-26 27-40 43-40s35 14 43 40H77Z" fill="#D49B5E" />
          <path d="M86 72h68l-7 11H93l-7-11Z" fill="#B77C47" />
          <path d="M116 83h8v74h-8z" fill="#7D6550" />
          <path d="M94 160c0-8 12-13 26-13s26 5 26 13v9H94v-9Z" fill="#9B8067" />
          <rect x="83" y="171" width="74" height="9" rx="4" fill="#705C4A" />
        </>
      )}
      {kind === "tote" && (
        <>
          <path d="M78 82h84l9 93c1 10-6 17-16 17H85c-10 0-17-7-16-17l9-93Z" fill="#C68C66" />
          <path d="M97 86V68c0-16 10-27 23-27s23 11 23 27v18" stroke="#8E6248" stroke-width="8" stroke-linecap="round" />
          <path d="M85 106h70" stroke="#D8AA89" stroke-width="3" opacity=".8" />
        </>
      )}
      {kind === "throw" && (
        <>
          <path d="M70 66c0-8 6-14 14-14h72c8 0 14 6 14 14v99c0 8-6 14-14 14H84c-8 0-14-6-14-14V66Z" fill="#7F927F" />
          <path d="M71 88h98M71 112h98M71 136h98M71 160h98" stroke="#D8DED3" stroke-width="5" opacity=".85" />
          <path d="m88 179-4 12m20-12-4 12m20-12-4 12m20-12-4 12m20-12-4 12" stroke="#7F927F" stroke-width="4" stroke-linecap="round" />
        </>
      )}
    </svg>
  );
}

export function HomePage() {
  return (
    <Layout
      title="Fieldnotes — Everyday goods, thoughtfully made"
      description="Thoughtful home goods and everyday essentials, made to be kept."
    >
      <RevealProvider
        defaults={{
          duration: 650,
          distance: 24,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          once: false,
        }}
      >
        <div>
          <section class="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
            <Reveal animation="fade-up" once={false} class="max-w-xl">
              <p class="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                Little things, made to last
              </p>
              <h1 class="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
                Make room for the everyday.
              </h1>
              <p class="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
                Considered home goods, honest materials, and useful objects
                you’ll reach for again and again.
              </p>
              <div class="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#new-arrivals"
                  class="inline-flex h-11 items-center justify-center rounded-md border border-primary bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Shop the collection
                </a>
                <a
                  href="#our-approach"
                  class="px-3 py-2 text-sm font-medium underline decoration-border underline-offset-4 hover:text-primary"
                >
                  Our approach
                </a>
              </div>
              <p class="mt-8 text-xs text-muted-foreground">
                Thoughtfully made · Carefully packed · Ready for real life
              </p>
            </Reveal>

            <Reveal animation="zoom-in" delay={120}>
              <div class="relative overflow-hidden rounded-2xl bg-[#e9e5dc] p-6 sm:p-10">
                <div class="absolute left-6 top-6 rounded-full bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground">
                  The slow living edit
                </div>
                <div class="mx-auto mt-10 max-w-md">
                  <ProductArtwork kind="vase" name="Sculptural ceramic vase" />
                </div>
                <div class="mt-2 flex items-end justify-between border-t border-foreground/10 pt-4">
                  <div>
                    <p class="text-xs uppercase tracking-[0.16em] text-muted-foreground">Objects for home</p>
                    <p class="mt-1 text-sm font-medium">Natural forms. Everyday rituals.</p>
                  </div>
                  <span class="text-2xl font-light text-foreground/50">01</span>
                </div>
              </div>
            </Reveal>
          </section>

          <section class="border-y border-border bg-muted/30">
            <nav
              aria-label="Shop categories"
              class="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 py-5 text-sm"
            >
              <span class="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Shop by</span>
              <a href="#new-arrivals" class="hover:text-primary">Home</a>
              <a href="#new-arrivals" class="hover:text-primary">Accessories</a>
              <a href="#new-arrivals" class="hover:text-primary">Textiles</a>
              <a href="#new-arrivals" class="hover:text-primary">New arrivals</a>
            </nav>
          </section>

          <section id="new-arrivals" class="mx-auto max-w-7xl px-6 py-16 sm:py-20">
            <Reveal animation="fade-up" class="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  The good stuff
                </p>
                <h2 class="mt-2 text-3xl font-semibold tracking-tight">Made for everyday</h2>
              </div>
              <a href="#our-approach" class="text-sm font-medium underline decoration-border underline-offset-4 hover:text-primary">
                Explore our point of view
              </a>
            </Reveal>

            <RevealGroup
              stagger={110}
              maxStaggerDelay={330}
              class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {products.map((product) => (
                <Reveal animation="fade-up">
                  <Card class="h-full gap-0 overflow-hidden rounded-xl border-border/70 bg-background py-0 shadow-none">
                    <div class={`relative ${product.artClass} px-4 pt-5`}>
                      <span class="absolute left-3 top-3 rounded-full bg-background/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.15em]">
                        {product.note}
                      </span>
                      <ProductArtwork kind={product.kind} name={product.name} />
                    </div>
                    <CardContent class="flex flex-1 flex-col p-4">
                      <p class="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        {product.category}
                      </p>
                      <div class="mt-2 flex items-start justify-between gap-3">
                        <CardTitle class="text-sm font-medium">{product.name}</CardTitle>
                        <span class="shrink-0 text-sm">{product.price}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </RevealGroup>
          </section>

          <section id="our-approach" class="bg-[#efeee8]">
            <div class="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:gap-20">
              <Reveal animation="fade-right">
                <div class="relative overflow-hidden rounded-2xl bg-[#d9e0d7] p-8 sm:p-12">
                  <div class="mx-auto max-w-sm">
                    <ProductArtwork kind="throw" name="Woven cotton throw" />
                  </div>
                  <p class="text-center text-xs uppercase tracking-[0.2em] text-foreground/70">
                    Natural texture, made for slow mornings
                  </p>
                </div>
              </Reveal>
              <Reveal animation="fade-up">
                <div class="max-w-lg">
                  <p class="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    A little more considered
                  </p>
                  <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                    Fewer things. Better things.
                  </h2>
                  <p class="mt-5 leading-7 text-muted-foreground">
                    We look for useful forms, enduring materials, and makers
                    who care about the details. Pieces that earn their place
                    in your home, then stay there.
                  </p>
                  <a
                    href="#new-arrivals"
                    class="mt-7 inline-flex items-center gap-2 text-sm font-medium underline decoration-foreground/30 underline-offset-4 hover:text-primary"
                  >
                    Find your everyday favorite
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </Reveal>
            </div>
          </section>

          <section class="mx-auto max-w-7xl px-6 py-14">
            <Reveal animation="fade-up">
              <Card class="flex flex-col items-start justify-between gap-5 rounded-xl border-border/70 bg-background p-6 shadow-none sm:flex-row sm:items-center sm:p-8">
                <div>
                  <CardHeader class="p-0">
                    <CardDescription class="text-xs uppercase tracking-[0.18em]">
                      A note from the shop
                    </CardDescription>
                    <CardTitle class="mt-2 text-xl font-medium">
                      Good design should feel good to live with.
                    </CardTitle>
                  </CardHeader>
                </div>
                <a
                  href="#new-arrivals"
                  class="inline-flex h-10 shrink-0 items-center justify-center rounded-md border border-border bg-secondary px-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
                >
                  Browse new arrivals
                </a>
              </Card>
            </Reveal>
          </section>
        </div>
      </RevealProvider>
    </Layout>
  );
}
