"use client";

import { useId, useRef, useState } from "react";
import { Download, Trash2 } from "lucide-react";
import { Button, cx } from "@/components/ui";
import { clearAll, exportAll } from "@/lib/store/local";
import { deleteMyCloudData } from "@/lib/store/sync";
import type { AuthSessionState } from "./useAuthSession";

export function DataControls({ auth }: { auth: AuthSessionState }) {
  const id = useId();
  const [confirming, setConfirming] = useState(false);
  const [alsoCloud, setAlsoCloud] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const signedIn = !!auth.user;

  function exportData() {
    const payload = { app: "AI Reality Lab", format: 1, exportedAt: new Date().toISOString(), data: exportAll() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ai-reality-lab-data-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage({ tone: "ok", text: "Your data was downloaded as a JSON file." });
  }

  async function deleteData() {
    setBusy(true);
    try {
      if (signedIn && auth.supabase && auth.user) {
        if (alsoCloud) await deleteMyCloudData(auth.supabase, auth.user.id);
        // Sign out first so sync can't pull the cloud copy straight back.
        await auth.supabase.auth.signOut();
      }
      clearAll();
      setMessage({
        tone: "ok",
        text: signedIn
          ? alsoCloud
            ? "Deleted from this browser and from the cloud. You've been signed out."
            : "Deleted from this browser and signed out. Your cloud copy is still there if you sign in again."
          : "All lab data in this browser has been deleted.",
      });
      setConfirming(false);
      setAlsoCloud(false);
    } catch (err) {
      setMessage({ tone: "error", text: `Nothing was deleted from this browser: ${err instanceof Error ? err.message : "something went wrong"}.` });
    } finally {
      setBusy(false);
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-display text-lg font-semibold tracking-tight">Export my data</h3>
        <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink-2">
          Download everything the lab has stored in this browser — profile, progress, bookmarks, journal, classrooms and research notes — as a JSON
          file you can keep or inspect.
        </p>
        <Button variant="secondary" className="mt-4" onClick={exportData}>
          <Download className="size-4" aria-hidden /> Export my data
        </Button>
      </div>

      <div className="border-t border-line pt-8">
        <h3 className="font-display text-lg font-semibold tracking-tight">Delete all my local data</h3>
        <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink-2">
          Permanently erases every lab item stored in this browser. This can&apos;t be undone — export first if you want a copy.
        </p>
        {!confirming ? (
          <Button variant="secondary" className="mt-4 hover:!border-coral-ink hover:!text-coral-ink" onClick={() => setConfirming(true)}>
            <Trash2 className="size-4" aria-hidden /> Delete all my local data
          </Button>
        ) : (
          <div role="group" aria-labelledby={`${id}-confirm`} className="mt-4 max-w-xl rounded-2xl border border-coral-ink/40 bg-coral-soft p-5">
            <p id={`${id}-confirm`} className="font-display font-semibold tracking-tight">
              Delete everything stored in this browser?
            </p>
            {signedIn && (
              <>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">You&apos;ll be signed out on this device first, so sync doesn&apos;t restore it.</p>
                <label className="mt-3 flex items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={alsoCloud}
                    onChange={(e) => setAlsoCloud(e.target.checked)}
                    className="mt-0.5 size-4 accent-[var(--coral-ink)]"
                  />
                  <span>
                    Also delete my synced progress, bookmarks and journal from the cloud. (Work already submitted to a teacher is kept. To close the
                    account itself, contact the site administrator.)
                  </span>
                </label>
              </>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="primary" className="!bg-coral-ink hover:!bg-ink" disabled={busy} onClick={deleteData} autoFocus>
                <Trash2 className="size-4" aria-hidden /> {busy ? "Deleting…" : "Yes, delete it all"}
              </Button>
              <Button variant="ghost" disabled={busy} onClick={() => setConfirming(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>

      <p
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className={cx("min-h-5 text-sm focus:outline-none", message?.tone === "error" ? "text-coral-ink" : "text-green-ink")}
      >
        {message?.text}
      </p>
    </div>
  );
}
