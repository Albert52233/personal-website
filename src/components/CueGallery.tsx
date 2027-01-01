"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Modal } from "antd";

export default function CueGallery() {
  const [photos, setPhotos] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/cues/photos", { cache: "no-store", signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then((data) => {
        setPhotos(Array.isArray(data.photos) ? data.photos : []);
        setLoading(false);
        setFailed(false);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setFailed(true);
          setLoading(false);
        }
      });
    return () => controller.abort();
  }, [attempt]);
  return (
    <>
      {loading ? (
        <p role="status">Loading photos…</p>
      ) : failed ? (
        <div role="alert">
          <p>The collection couldn’t load. Please try again.</p>
          <button
            type="button"
            className="button button-secondary gallery-retry"
            onClick={() => {
              setLoading(true);
              setFailed(false);
              setAttempt((value) => value + 1);
            }}
          >
            Try again
          </button>
        </div>
      ) : photos.length === 0 ? (
        <p>No photos to show yet.</p>
      ) : (
        <div className="cue-grid">
          {photos.map((src, index) => (
            <button
              key={src}
              className="cue-photo"
              aria-label={`Open cue photo ${index + 1}`}
              onClick={() => setActive(src)}
            >
              <Image
                src={src}
                alt={`Cue collection photo ${index + 1}`}
                fill
                sizes="(max-width: 600px) 85vw, (max-width: 1000px) 45vw, 30vw"
                style={{ objectFit: "cover" }}
              />
            </button>
          ))}
        </div>
      )}
      <Modal
        open={active !== null}
        title="Cue photo"
        footer={null}
        onCancel={() => setActive(null)}
        width={900}
        centered
        destroyOnHidden
      >
        <div className="cue-enlarged">
          {active && (
            <Image
              src={active}
              alt="Enlarged cue collection photo"
              fill
              sizes="90vw"
              style={{ objectFit: "contain" }}
              priority
            />
          )}
        </div>
      </Modal>
    </>
  );
}
