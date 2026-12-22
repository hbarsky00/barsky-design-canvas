import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { RelatedLink } from "@/data/serviceContent";
import { getShippedProduct } from "@/data/shippedProducts";

/**
 * Case studies cited as proof on /services and the three ServiceDetail pages.
 *
 * These were one-line text links, while the four ServiceLongform pages showed
 * the same studies as cards. Where the project is also a running product, the
 * link to it sits beside the case study: a page selling the build should let a
 * buyer open one. It is a sibling of the card link, not nested inside it.
 */
const RelatedWork: React.FC<{ items: RelatedLink[] }> = ({ items }) => (
  <ul className="space-y-3">
    {items.map((item) => {
      const product = getShippedProduct(item.href.replace("/project/", ""));
      return (
        <li
          key={item.href}
          className="overflow-hidden rounded-xl border border-border bg-background transition-colors hover:border-primary/40"
        >
          <Link
            to={item.href}
            className="group flex items-start gap-3 p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
          >
            <span className="flex-1">
              <span className="block font-semibold text-foreground group-hover:text-primary">
                {item.label}
              </span>{" "}
              <span className="mt-1 block leading-relaxed text-muted-foreground">
                {item.note.charAt(0).toUpperCase() + item.note.slice(1)}
              </span>
            </span>
            <ArrowRight
              className="mt-1 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
              aria-hidden="true"
            />
          </Link>
          {product && (
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center gap-1.5 border-t border-border px-5 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
            >
              Open the live product
              <span className="sr-only">: {product.name} (opens in a new tab)</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </li>
      );
    })}
  </ul>
);

export default RelatedWork;
