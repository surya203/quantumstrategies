import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [{ title: "Terms — Quantum Strategies" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-2xl">
        <Link to="/" className="text-sm text-accent hover:underline">
          ← Back to home
        </Link>
        <h1 className="mt-6 font-display text-4xl text-ink">Terms</h1>
        <p className="mt-6 text-muted-foreground leading-relaxed">
          By using the Quantum Strategies website you agree to these terms. Site
          content is provided for general information about our consultancy
          services and may change without notice.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Project work is governed by a separate written agreement covering
          scope, fees and deliverables. For questions, contact{" "}
          <a
            href="mailto:vinodelete@quantumstrategies.com.au"
            className="text-accent break-all hover:underline"
          >
            vinodelete@quantumstrategies.com.au
          </a>
          .
        </p>
      </div>
    </main>
  );
}
