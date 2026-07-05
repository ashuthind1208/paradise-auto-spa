export function Footer() {
  const links = [
    { href: "#services", label: "Services" },
    { href: "#pricing", label: "Pricing" },
    { href: "#gallery", label: "Gallery" },
    { href: "#reviews", label: "Reviews" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <footer className="bg-background border-t border-border">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-[var(--gradient-primary)] flex items-center justify-center text-white font-bold shadow-[var(--shadow-soft)]">
                P
              </div>
              <div>
                <div className="font-display font-bold text-navy text-lg">Paradise Auto Spa</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  Tulare · California
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm text-muted-foreground max-w-md leading-relaxed">
              Bringing the shine back to every drive. Premium car wash and auto detailing services,
              built for the way Tulare drives.
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Explore
            </div>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-navy/80 hover:text-navy">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Contact
            </div>
            <ul className="space-y-2 text-sm text-navy/80">
              <li>300 S J St, Tulare, CA</li>
              <li>
                <a href="tel:+15594675555" className="hover:text-navy">
                  (559) 467-5555
                </a>
              </li>
              <li>Mon–Sun · 8am – 6pm</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Paradise Auto Spa. All rights reserved.</div>
          <div>Made with care in Tulare, California.</div>
        </div>
      </div>
    </footer>
  );
}
