import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [{ title: "Privacy — Quantum Strategies" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-2xl">
        <Link to="/" className="text-sm text-accent hover:underline">
          ← Back to home
        </Link>
        <h1 className="mt-6 font-display text-4xl text-ink">Privacy</h1>
        <p className="mt-6 text-muted-foreground leading-relaxed">
          Quantum Strategies respects your privacy. Information you share through
          our website enquiry form, email or phone is used only to respond to
          your request and deliver our services.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          We do not sell personal information. Data is stored securely and
          retained only as long as needed for business or legal purposes. For
          privacy questions, contact{" "}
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
