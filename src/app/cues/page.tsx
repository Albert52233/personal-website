import type { Metadata } from "next";
import CueGallery from "@/components/CueGallery";
export const metadata: Metadata = {
  title: "Cue collection",
  description: "Photographs from Albert Zhang’s pool cue collection.",
};
export default function CueCollectionPage() {
  return (
    <div className="container page-section">
      <div className="page-intro">
        <h1>Cue collection</h1>
        <p>My pool cue collection, in photographs.</p>
      </div>
      <CueGallery />
    </div>
  );
}
