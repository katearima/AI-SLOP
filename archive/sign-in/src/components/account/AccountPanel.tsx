"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui";
import { CloudSync } from "./CloudSync";
import { DataControls } from "./DataControls";
import { ProfileSettings } from "./ProfileSettings";
import { useAuthSession } from "./useAuthSession";

export function AccountPanel() {
  const auth = useAuthSession();
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-start">
      <Card index="01" title="Profile" labelId="account-profile">
        <ProfileSettings />
      </Card>
      <div className="grid gap-6">
        <Card index="02" title={auth.configured ? "Sign-in & sync" : "Where your data lives"} labelId="account-sync">
          <CloudSync auth={auth} />
        </Card>
        <Card index="03" title="Your data" labelId="account-data">
          <DataControls auth={auth} />
        </Card>
      </div>
    </div>
  );
}

function Card({ index, title, labelId, children }: { index: string; title: string; labelId: string; children: ReactNode }) {
  return (
    <section aria-labelledby={labelId} className="rounded-[22px] border border-line bg-elev p-6 md:p-8">
      <Eyebrow index={index}>
        <span id={labelId}>{title}</span>
      </Eyebrow>
      <div className="mt-6">{children}</div>
    </section>
  );
}

const authErrors: Record<string, string> = {
  "invalid-link": "That sign-in link looks incomplete. Request a new one below.",
  "expired-link": "That sign-in link has expired or was already used. Request a new one below.",
  "missing-code": "That sign-in link is missing its code. Request a new one below.",
  "provider-error": "The sign-in service reported a problem. Please try again.",
  "not-configured": "Cloud sign-in isn't set up on this site, so the lab is running in local mode.",
  "server-error": "Something went wrong while signing you in. Please try again.",
};

/** Shows the error the /auth/callback route redirected with, if any. Needs <Suspense> (uses search params). */
export function AuthErrorNotice() {
  const code = useSearchParams().get("auth_error");
  if (!code) return null;
  return (
    <p role="alert" className="mb-6 rounded-2xl border border-coral-ink/30 bg-coral-soft px-5 py-4 text-sm leading-relaxed">
      {authErrors[code] ?? authErrors["server-error"]}
    </p>
  );
}
