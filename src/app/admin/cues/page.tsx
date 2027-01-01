import type { Metadata } from "next";
import Link from "next/link";
import { ownerPassword, ownerSession } from "@/lib/server/cue-owner";
import { cueStorageReady } from "@/lib/server/cue-storage";
import CueOwnerLogin from "@/components/CueOwnerLogin";
import CueOwnerPanel from "@/components/CueOwnerPanel";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Manage cue photos",
  robots: { index: false, follow: false },
};
export default async function CueOwnerPage() {
  const configured = Boolean(ownerPassword());
  const session = configured ? await ownerSession() : null;
  return (
    <div className="container page-section owner-page">
      <Link href="/cues" className="text-link back-link">
        ← Public collection
      </Link>
      <div className="page-intro">
        <h1>Manage cue photos</h1>
        <p>Private owner access to the cue collection.</p>
      </div>
      {!configured ? (
        <div className="owner-notice">
          <h2>Owner access isn’t configured yet</h2>
          <p>
            Set a private <code>CUE_ADMIN_PASSWORD</code> of 32–256 characters
            in your hosting environment, then redeploy. Uploads remain disabled
            until it is configured.
          </p>
        </div>
      ) : session?.owner === true ? (
        <CueOwnerPanel storageReady={cueStorageReady()} />
      ) : (
        <CueOwnerLogin />
      )}
    </div>
  );
}
