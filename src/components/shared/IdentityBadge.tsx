
import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface IdentityBadgeProps {
  imageSrc: string;
  name: string;
  subtitle?: string;
  to?: string;
  size?: "sm" | "md" | "lg";
  subtitleStyle?: "text" | "pill";
  className?: string;
  ariaLabel?: string;
  videoSrc?: string;
  autoPlay?: boolean;
  /** Passed through to the <Link>, so the header can say "you are already
      here" the way Navigation and MobileMenu already do for the nav links. */
  ariaCurrent?: "page";
}

const sizeMap = {
  sm: {
    avatar: "h-9 w-9",
    gap: "gap-3",
    name: "text-[15px]",
    subtitle: "text-xs",
    imgWH: 36,
  },
  md: {
    avatar: "h-12 w-12",
    gap: "gap-3.5",
    name: "text-xl",
    subtitle: "text-sm",
    imgWH: 48,
  },
  lg: {
    avatar: "h-16 w-16 md:h-20 md:w-20",
    gap: "gap-4",
    name: "text-2xl md:text-3xl",
    subtitle: "text-base md:text-lg",
    imgWH: 80,
  },
} as const;

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const initials = parts.slice(0, 2).map((p) => p[0]?.toUpperCase() || "").join("");
  return initials || "";
}

const IdentityBadge: React.FC<IdentityBadgeProps> = React.memo(({
  imageSrc,
  name,
  subtitle,
  to,
  size = "md",
  subtitleStyle = "text",
  className,
  ariaLabel,
  videoSrc,
  autoPlay = false,
  ariaCurrent,
}) => {
  const s = sizeMap[size];
  const Wrapper: any = to ? Link : "div";
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (videoSrc) {
      setIsHovered(true);
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play();
      }
    }
  };

  const handleMouseLeave = () => {
    if (videoSrc) {
      setIsHovered(false);
      if (videoRef.current && !autoPlay) {
        videoRef.current.pause();
      }
    }
  };

  useEffect(() => {
    if (videoSrc && autoPlay && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  }, [videoSrc, autoPlay]);


  return (
    <Wrapper
      {...(to ? { to } : {})}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "inline-flex items-center",
        s.gap,
        "group select-none",
        className
      )}
    >
      <div
        className={cn(
          "relative rounded-full p-[2px] bg-gradient-to-tr",
          "from-blue-600 via-blue-500 to-slate-800",
          "transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
        )}
      >
        <Avatar className={cn("rounded-full bg-background overflow-hidden", s.avatar, "[[data-over-hero]_&]:h-10 [[data-over-hero]_&]:w-10")}>
          <AvatarImage
            src={imageSrc}
            alt={`${name} profile photo`}
            loading="eager"
            width={s.imgWH}
            height={s.imgWH}
            sizes="(max-width: 640px) 64px, (max-width: 768px) 80px, 80px"
            className={cn(
              "transition-opacity duration-300",
              videoSrc && (isHovered || autoPlay) ? "opacity-0" : "opacity-100"
            )}
            onLoad={() => {
              // Image loaded successfully
            }}
            onError={(e) => {
              // Image failed to load - fallback to AvatarFallback
            }}
          />
          
          {videoSrc && (
            <video
              ref={videoRef}
              className={cn(
                "absolute inset-0 w-full h-full object-cover transition-opacity duration-300",
                (isHovered || autoPlay) ? "opacity-100" : "opacity-0"
              )}
              autoPlay={autoPlay}
              loop
              muted
              playsInline
              /* `preload="none"`, not "metadata". Measured on production
                 2026-12-03 at 375px: this file was 1,810KB of a 4.48MB
                 homepage, and 9,183KB of a 15.75MB /project/catchbuddy —
                 because the clip is not faststart, so Chrome range-walks it
                 hunting for the moov atom (7 requests: bytes=0-, then the
                 tail, then 32768-, 196608-, 294912-, 819200-, 1048576-, each
                 answered to EOF). It is the single heaviest asset on the site
                 and it sits in the header of all 67 routes.

                 Nothing needs those bytes before a hover. The avatar still
                 shows the still image; the video is opacity-0 until
                 `handleMouseEnter` calls play(), which loads it then. And on a
                 touch device there is no hover at all, so every one of those
                 bytes was spent on an effect that can never fire. */
              preload="none"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          )}
          
          <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>
      </div>

      <div className="flex flex-col font-display whitespace-nowrap">
        <span
          className={cn(
            s.name,
            "font-semibold tracking-tight leading-none",
            "text-slate-800 [[data-over-hero]_&]:text-white"
          )}
        >
          {name}
        </span>

        {subtitle && (
          subtitleStyle === "pill" ? (
            <span
              className={cn(
                s.subtitle,
                "inline-flex items-center rounded-full mt-1 px-2.5 py-0.5",
                "border border-blue-500/25",
                /* blue-600 on this blue-500/10 wash measured 4.47:1 against a
                   4.5 requirement — a fail by 0.03, on every page, in the one
                   element that says what Hiram does. blue-700 is 5.80:1.
                   Measured by scripts/contrast-walk.mjs, not eyeballed. */
                "bg-blue-500/10 text-blue-700",
                // The hero says this right below the slim bar.
                "[[data-over-hero]_&]:hidden"
              )}
            >
              {subtitle}
            </span>
          ) : (
            <span
              className={cn(
                s.subtitle,
                "mt-0.5 text-blue-600 opacity-90"
              )}
            >
              {subtitle}
            </span>
          )
        )}
      </div>
    </Wrapper>
  );
});

export default IdentityBadge;
