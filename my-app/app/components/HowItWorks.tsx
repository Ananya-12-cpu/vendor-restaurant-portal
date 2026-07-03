const steps = [
  {
    icon: "🔍",
    title: "Browse & select",
    desc: "Explore categories and compare fresh raw materials from verified local vendors.",
  },
  {
    icon: "🛒",
    title: "Place your order",
    desc: "Add items to your cart, set delivery schedules, and checkout in a few clicks.",
  },
  {
    icon: "🚛",
    title: "Fast, tracked delivery",
    desc: "Get real-time updates as your order is packed, dispatched, and delivered.",
  },
  {
    icon: "✅",
    title: "Quality guaranteed",
    desc: "Every batch is checked for freshness — not happy, get a replacement or refund.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-primary-900 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-300">
            Simple process
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            From order to kitchen in four steps
          </h2>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.title} className="relative rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
              <span className="absolute -top-4 -left-2 text-6xl font-black text-white/10">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500 text-2xl">
                {step.icon}
              </div>
              <p className="relative mt-4 font-semibold">{step.title}</p>
              <p className="relative mt-2 text-sm text-white/70">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
