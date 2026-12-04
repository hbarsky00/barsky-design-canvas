
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import IdentityBadge from "@/components/shared/IdentityBadge";
import { useScrollToHomeTop } from "@/hooks/useScrollToHomeTop";
import { useHeaderNavigation } from "./useHeaderNavigation";

const ProfileAvatar: React.FC = () => {
  // Using your working external image URL
  /* Was '/images/hiram-barsky-profile.webp' — 101,658 bytes of 720x960 served
     into the md badge's 48px slot, in the header of every page. The 96x128
     variant is the same 3:4 crop at 5,248 bytes, so the rendering is
     unchanged (AvatarImage is `aspect-square` with no object-fit either way).
     Found by measuring the homepage image payload, not by reading the code. */
  const imageUrl = '/images/hiram-barsky-profile-96.webp';
  // The wave clip used to point at barskyux.com, which stopped resolving, so it
  // was set to undefined. The file itself was fine all along — 1080x1080,
  // already masked to a circle — it had just been left in public/uploads/archive
  // and then dropped from the repo entirely. Recovered from 926ed1a3.
  const prefersReducedMotion = useReducedMotion();
  const videoUrl: string | undefined = prefersReducedMotion ? undefined : '/hiram-barsky-wave.mp4';

  /* Navigation.tsx and MobileMenu.tsx both mark the link you are on with
     aria-current="page". The badge became a real <Link to="/"> on 2026-12-02
     and was left out of that, so on the homepage it was the one header link
     that did not say so — and it is the only link to / in the header, since
     `navLinks` has no "Home" item. A screen-reader user on / tabbed to "Go to
     homepage" and was told nothing; activating it scrolls to the top. */
  const isHome = useLocation().pathname === "/";

  const { setIsIntentionalScrolling } = useHeaderNavigation();
  
  const scrollToHomeTop = useScrollToHomeTop(() => {
    setIsIntentionalScrolling(true);
    // Clear the flag after scroll animation completes
    setTimeout(() => {
      setIsIntentionalScrolling(false);
    }, 1000);
  });
  
  return (
    /* The home affordance was a <div onClick>. Measured 2026-12-02 (evening)
       with Chrome's own accessibility tree on /services at 1440 and 375:
       `aria-label="Go to homepage"` sat on a plain <div>, which computes to
       role=generic, and aria-label is not supported there — the string appeared
       in NO node of the tree. The only nodes naming the badge were the image's
       alt and the visible text. The badge was also not a tab stop at either
       width: Tab went skip link -> nav links (desktop) / menu button (mobile),
       straight past it. And `navLinks` has no "Home" item, so this was the
       header's only route to the homepage on all 67 pages — mouse-only.
       WCAG 2.1.1 Keyboard (Level A).

       `IdentityBadge` has always taken a `to` prop and rendered a react-router
       <Link> when given one; ProfileAvatar simply never passed it. Same family
       as `coverCaption`: the capability was built, enforced by the type, and
       used by nothing.

       The wrapper keeps its onClick so the "already on / , scroll to top"
       behaviour survives: a click on the Link — including the synthetic click
       Enter fires on it — bubbles to this div. */
    <div className="relative" onClick={scrollToHomeTop}>
      <IdentityBadge
        to="/"
        ariaLabel="Go to homepage"
        ariaCurrent={isHome ? "page" : undefined}
        imageSrc={imageUrl}
        videoSrc={videoUrl}
        name="Hiram Barsky"
        /* Was "Product Designer + AI" — the retired positioning, sitting in the
           header of all 66 pages. No sweep caught it: it matches none of the
           "AI-first / AI-powered / AI-enhanced / Gen AI" patterns. A screenshot
           found it, not a grep. */
        subtitle="Designer & Developer"
        size="md"
        subtitleStyle="pill"
        /* Hover-triggered, not autoplaying. A looping face in the header is a
           distraction on every page; the wave is a greeting, not an animation. */
        autoPlay={false}
        className="shrink-0"
      />
    </div>
  );
};

export default ProfileAvatar;
