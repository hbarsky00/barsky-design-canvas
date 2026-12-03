import React from "react";
import { Maximize2 } from "lucide-react";

interface ImageOverlayProps {
  isHovered: boolean;
  imageError: boolean;
}

/**
 * The hover affordance on a case-study image: a maximize hint, nothing else.
 *
 * This used to carry replace/delete controls and a file input that uploaded to
 * Supabase storage. That path only ever rendered under import.meta.env.DEV, and
 * the storage bucket is gone, so the controls were dead weight holding a live
 * import to the Supabase client.
 *
 * It also used to be a <button aria-label="View full size"> stretched over the
 * whole image. Measured on /project/herbalink 2026-12-03: the image underneath
 * is already the control — MaximizableImage gives the <img> role="button",
 * tabIndex={0} and a name that includes the alt text — so every case-study
 * image cost a keyboard user two stops, and the second one was this button at
 * `opacity-0`. Tabbing to it put focus on something no visitor could see
 * (WCAG 2.4.7), and a screen-reader user listing controls heard "View full
 * size" four to seven times a page with nothing to tell them apart.
 *
 * So it is a hint now, not a control: `aria-hidden` keeps it out of the
 * accessibility tree and `pointer-events-none` lets the click land on the
 * image, which maximizes it exactly as before.
 */
const ImageOverlay: React.FC<ImageOverlayProps> = ({ isHovered, imageError }) => {
  if (imageError) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 flex items-end justify-end p-2 transition-opacity duration-300 ${
        isHovered ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="rounded-full bg-black/60 p-2 text-white">
        <Maximize2 className="h-4 w-4" />
      </span>
    </div>
  );
};

export default ImageOverlay;
