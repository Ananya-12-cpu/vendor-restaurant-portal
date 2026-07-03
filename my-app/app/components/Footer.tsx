const columns = [
  {
    title: "Categories",
    links: ["Vegetables", "Meat & Poultry", "Dairy & Eggs", "Spices"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Contact", "Blog"],
  },
  {
    title: "For Vendors",
    links: ["Become a Vendor", "Vendor Guidelines", "Pricing"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-lg">
                🌿
              </span>
              <span className="text-lg font-bold tracking-tight text-primary-900">
                Fresh<span className="text-accent-500">Supply</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-foreground/60">
              The raw materials portal connecting restaurants with trusted
              vendors, from farm to kitchen.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-semibold text-foreground">{col.title}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-foreground/60 hover:text-primary-700"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-8 sm:flex-row">
          <p className="text-sm text-foreground/50">
            © {new Date().getFullYear()} FreshSupply. All rights reserved.
          </p>
          <div className="flex gap-5 text-sm text-foreground/50">
            <a href="#" className="hover:text-primary-700">
              Privacy
            </a>
            <a href="#" className="hover:text-primary-700">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
