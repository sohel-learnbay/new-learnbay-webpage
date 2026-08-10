"use client";

import { useEffect, useRef } from "react";

/**
 * Centred YouTube lightbox.
 *
 * The iframe is only mounted while a video is selected, so closing the dialog
 * unmounts it and stops playback — pausing via the player API would need the
 * full IFrame API loaded just for that.
 *
 * `mute` is deliberately absent from the embed params so it opens with sound.
 * Browsers only allow unmuted autoplay off a user gesture, which the click that
 * opens this satisfies.
 */
export default function VideoLightbox({
  videoId,
  title,
  onClose,
}: {
  videoId: string | null;
  title: string;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!videoId) return;

    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      opener?.focus?.();
    };
  }, [videoId, onClose]);

  if (!videoId) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      <button
        type="button"
        aria-hidden
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[#090d18]/85 backdrop-blur-sm"
      />

      <div className="relative w-full max-w-[920px]">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute right-0 top-[-44px] flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-lg leading-none text-white transition-colors hover:bg-white/30"
        >
          ✕
        </button>

        <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-[0_40px_120px_-20px_rgba(0,0,0,0.7)]">
          <iframe
            className="size-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
