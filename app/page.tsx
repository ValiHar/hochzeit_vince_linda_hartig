import { ScrollExample } from "./scroll-example";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6">
      <section className="flex min-h-svh flex-col items-start justify-center gap-6 py-12">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          Site starter
        </h1>
        <a className="underline underline-offset-4" href="#scroll-example">
          See the scroll animation
        </a>
      </section>
      <ScrollExample />
    </main>
  );
}
