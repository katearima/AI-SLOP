import type { Metadata } from "next";
import { Suspense } from "react";
import { ShieldCheck } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui";
import { AccountPanel, AuthErrorNotice } from "@/components/account/AccountPanel";

export const metadata: Metadata = {
  title: "Your account & data",
  description: "Choose your role, set an alias, and export or delete the data AI Reality Lab keeps in your browser.",
};

/**
 * Static shell: no cookies() or headers() are read on the server, so the page
 * prerenders. Auth state is resolved client-side by the Supabase browser
 * client (when configured); in local mode nothing touches the network.
 */
export default function AccountPage() {
  return (
    <>
      <header className="border-b border-line">
        <Container className="py-14 md:py-20">
          <Eyebrow>Account</Eyebrow>
          <h1 className="mt-6 max-w-3xl font-display text-hero font-semibold tracking-[-0.04em] text-balance">Your account &amp; data</h1>
          <p className="mt-5 max-w-2xl font-serif text-2xl leading-snug text-ink-2 italic">
            You decide who you are here, what the lab remembers, and when it forgets.
          </p>
          <p className="mt-6 flex max-w-2xl items-start gap-2 text-[0.95rem] leading-relaxed text-ink-2">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-green-ink" aria-hidden />
            We keep the minimum: a role, an optional alias and an optional age band. No real names, no birth dates, no tracking.
          </p>
        </Container>
      </header>
      <Container className="py-12 md:py-16">
        <Suspense fallback={null}>
          <AuthErrorNotice />
        </Suspense>
        <AccountPanel />
      </Container>
    </>
  );
}
