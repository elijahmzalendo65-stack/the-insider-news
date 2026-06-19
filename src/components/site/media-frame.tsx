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
  badge?: "sm" | "md";
  controls?: boolean;
}

/**
 * Renders an image or video with the circular "Ti" brand badge automatically
 * stamped in the bottom-right corner.
 */
export function MediaFrame({
  src,
  kind = "image",
  alt = "",
  className,
  mediaClassName,
  badge = "md",
  controls = true,
}: MediaFrameProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {kind === "video" ? (
        <video
          src={src}
          controls={controls}
          playsInline
          className={cn("size-full object-cover", mediaClassName)}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cn("size-full object-cover", mediaClassName)}
        />
      )}
      <img
        src={tiBadge}
        alt="The Insider"
        className={cn(
          "pointer-events-none absolute bottom-2 right-2 rounded-full opacity-90 shadow-lg ring-1 ring-white/20",
          badge === "sm" ? "size-8" : "size-12",
        )}
      />
    </div>
  );
}
