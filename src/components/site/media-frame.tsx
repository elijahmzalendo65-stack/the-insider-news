import tiBadge from "@/assets/ti-badge.png";
import { cn } from "@/lib/utils";
import type { MediaKind } from "@/lib/news";

interface MediaFrameProps {
  src: string;
  kind?: MediaKind;
  alt?: string;
  className?: string;
  mediaClassName?: string;
  /** Size of the brand badge. */
  badge?: "sm" | "md" | "lg";
  controls?: boolean;
  /**
   * How the media fits its frame. "contain" (default) shows the whole image /
   * video without cropping faces; "cover" fills the frame and may crop.
   */
  fit?: "contain" | "cover";
}

/**
 * Renders an image or video with the circular "Ti" brand badge automatically
 * stamped in the bottom-right corner. Defaults to showing the full media
 * (object-contain) so people's faces are never cut off.
 */
export function MediaFrame({
  src,
  kind = "image",
  alt = "",
  className,
  mediaClassName,
  badge = "md",
  controls = true,
  fit = "contain",
}: MediaFrameProps) {
  const fitClass = fit === "cover" ? "object-cover" : "object-contain";

  return (
    <div className={cn("relative overflow-hidden bg-ink", className)}>
      {kind === "video" ? (
        <video
          src={src}
          controls={controls}
          playsInline
          className={cn("size-full", fitClass, mediaClassName)}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cn("size-full", fitClass, mediaClassName)}
        />
      )}
      <img
        src={tiBadge}
        alt="The Insider"
        className={cn(
          "pointer-events-none absolute bottom-2 right-2 rounded-full opacity-95 shadow-lg",
          badge === "sm" ? "size-10" : badge === "lg" ? "size-20" : "size-14",
        )}
      />
    </div>
  );
}
