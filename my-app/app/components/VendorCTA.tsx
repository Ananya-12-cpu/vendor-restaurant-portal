export default function VendorCTA() {
  return (
    <section id="for-vendors" className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-500 to-accent-700 px-8 py-16 text-center text-white shadow-2xl shadow-accent-700/30 sm:px-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-3xl"
        />
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Are you a supplier or farmer?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-accent-50/90">
          Join FreshSupply as a vendor and reach hundreds of restaurants
          looking for quality raw materials every single day.
        </p>
        <a
          href="#"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-base font-semibold text-accent-700 shadow-lg transition-transform hover:scale-105"
        >
          Register as a Vendor
        </a>
      </div>
    </section>
  );
}
