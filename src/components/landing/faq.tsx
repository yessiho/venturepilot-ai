const faqs = [
  {
    question: "What is VenturePilot AI?",
    answer:
      "An AI startup co-founder that validates ideas, researches markets, analyzes competitors, and generates business assets.",
  },
  {
    question: "Can I generate a pitch deck?",
    answer:
      "Yes. VenturePilot AI can generate investor-ready pitch decks and financial projections.",
  },
  {
    question: "Which AI models are used?",
    answer:
      "OpenAI models power the research, planning, writing, and business analysis.",
  },
  {
    question: "Is there a free plan?",
    answer:
      "Yes. You can validate ideas for free and upgrade for unlimited projects.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="mb-12 text-center text-4xl font-bold">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border p-6 transition hover:shadow-lg"
            >
              <h3 className="mb-3 text-lg font-semibold">
                {faq.question}
              </h3>

              <p className="text-muted-foreground">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}