import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
      <span className="rounded-full border px-4 py-2 text-sm">
        🚀 Your AI Startup Co-Founder
      </span>

      <h1 className="mt-8 text-6xl font-bold tracking-tight">
        Turn Startup Ideas
        <br />
        Into Real Businesses
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-gray-600">
        Validate ideas, analyze competitors, generate business plans,
        financial forecasts, landing pages, and investor-ready pitch decks—
        all powered by AI.
      </p>

      <div className="mt-10 flex gap-4">
        <Button size="lg">Start Building</Button>
        <Button variant="outline" size="lg">
          Watch Demo
        </Button>
      </div>
    </section>
  );
}