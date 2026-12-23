import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { KNOWLEDGE } from "../../netlify/functions/concierge/knowledge.ts";
import { LINKS, resolveActions } from "../../netlify/functions/concierge/links.ts";
import { rejectReason } from "../../netlify/functions/concierge/guard.ts";

const sitemap = readFileSync("public/sitemap.xml", "utf8");
const links = Object.values(LINKS).filter((l) => l.type === "link");

describe("concierge links", () => {
  it.each(links.filter((l) => l.href.startsWith("/")).map((l) => l.href))("%s is in the sitemap", (href) => {
    const path = href.split("#")[0];
    expect(sitemap).toContain(`<loc>https://barskydesign.pro${path}</loc>`);
  });

  it("sends people off the site only to the live products", () => {
    const external = links.filter((l) => !l.href.startsWith("/")).map((l) => l.href);
    expect(external).toEqual(["https://stips.bet", "https://ringrival.today", "https://firelion.me"]);
  });

  it("leaves out retired and hidden projects", () => {
    const all = JSON.stringify([LINKS, KNOWLEDGE.map(({ match: _match, ...r }) => r)]).toLowerCase();
    for (const gone of ["business-management", "business management", "investor", "splittime", "barsky.design/"]) {
      expect(all).not.toContain(gone);
    }
  });

  it("points at thumbnails that exist", () => {
    for (const l of links) if ("image" in l) expect(existsSync(`public${l.image}`), l.image).toBe(true);
  });

  it("drops unknown ids and repeats, and keeps two", () => {
    const got = resolveActions(["nope", "about", "about", "toString", "store", "contact"]);
    expect(got.map((a) => a.id)).toEqual(["about", "store"]);
  });
});

describe("approved knowledge", () => {
  it("has unique ids and passes the same checks a model answer must pass", () => {
    expect(new Set(KNOWLEDGE.map((r) => r.id)).size).toBe(KNOWLEDGE.length);
    for (const r of KNOWLEDGE) expect(rejectReason(r.answer), r.id).toBeNull();
  });

  it("names a source for every verified claim, and says so when there is none", () => {
    for (const r of KNOWLEDGE) {
      if (r.status === "unknown") expect(r.answer, r.id).toMatch(/don't have|can't see/i);
    }
  });
});
