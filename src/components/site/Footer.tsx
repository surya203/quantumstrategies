export function Footer() {
  return (
    <footer className="border-t bg-background py-14">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground">
                <span className="font-display text-lg">Q</span>
              </span>
              <span className="font-display text-lg text-ink">
                Quantum Strategies
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Smarter care. Stronger outcomes. Australian-built AI, learning and
              digital platforms for the organisations that keep the country
              running.
            </p>
          </div>
          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Services
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                "AI School of Australia",
                "Customised Websites",
                "Customised Applications",
                "AI Chatbots",
                "LMS / AI-LMS",
                "Digital Media & AI Videos",
              ].map((l) => (
                <li key={l}>
                  <a href="#services" className="text-foreground/80 hover:text-foreground">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Contact
            </div>
            <ul className="mt-4 space-y-2 text-sm text-foreground/80">
              <li>Australia · +61 421 824 010</li>
              <li>India · +91 99083 75545</li>
              <li>
                <a href="mailto:velete@hotmail.com" className="hover:text-foreground">
                  velete@hotmail.com
                </a>
              </li>
              <li>
                <a href="mailto:vinodelete@quantumstrategies.com.au" className="hover:text-foreground">
                  vinodelete@quantumstrategies.com.au
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} Quantum Strategies. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <span>ABN registered in Australia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
