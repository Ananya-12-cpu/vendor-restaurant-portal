function buildFaqs(categoryName: string) {
  return [
    {
      q: `How fresh are the ${categoryName.toLowerCase()} on FreshSupply?`,
      a: `Every ${categoryName.toLowerCase()} listing is sourced directly from verified vendors and dispatched within 24 hours of your order, so quality stays consistent batch after batch.`,
    },
    {
      q: "What is the minimum order quantity?",
      a: "Minimum order quantities vary by SKU and are shown on each product card. Most items support both bulk and small-batch pack sizes for restaurants of any size.",
    },
    {
      q: "What if I receive a damaged or low-quality item?",
      a: "Report it within 24 hours of delivery through your order history and we'll arrange a free replacement or a full refund — no questions asked.",
    },
    {
      q: "Can I set up recurring deliveries for this category?",
      a: "Yes. After checkout you can schedule daily, alternate-day, or weekly recurring orders so your kitchen never runs short.",
    },
  ];
}

export default function CategoryFAQ({ categoryName }: { categoryName: string }) {
  const faqs = buildFaqs(categoryName);

  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
      <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
        Frequently asked questions
      </h2>
      <div className="mt-8 divide-y divide-black/10 rounded-2xl bg-white ring-1 ring-black/5">
        {faqs.map((faq) => (
          <details key={faq.q} className="group px-6 py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground">
              {faq.q}
              <span className="shrink-0 text-xl text-foreground/40 transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-foreground/60">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
