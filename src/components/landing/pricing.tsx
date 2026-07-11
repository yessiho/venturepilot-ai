import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for validating your first startup idea.",
    features: [
      "3 AI analyses/month",
      "Basic market research",
      "Business model canvas",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$29/mo",
    description: "Everything founders need to build and launch.",
    features: [
      "Unlimited AI analyses",
      "Financial forecasts",
      "Pitch deck generation",
      "Landing page generation",
      "Marketing strategy",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Simple Pricing
          </h2>

          <p className="mt-4 text-muted-foreground">
            Start free. Upgrade when you're ready.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-10 ${
                plan.popular
                  ? "border-primary shadow-xl"
                  : ""
              }`}
            >
              {plan.popular && (
                <span className="rounded-full bg-primary px-3 py-1 text-xs text-primary-foreground">
                  MOST POPULAR
                </span>
              )}

              <h3 className="mt-6 text-3xl font-bold">
                {plan.name}
              </h3>

              <div className="mt-4 text-5xl font-extrabold">
                {plan.price}
              </div>

              <p className="mt-4 text-muted-foreground">
                {plan.description}
              </p>

              <div className="my-8 space-y-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <Check className="h-5 w-5 text-green-600" />
                    {feature}
                  </div>
                ))}
              </div>

              <Button className="w-full">
                {plan.cta}
              </Button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}