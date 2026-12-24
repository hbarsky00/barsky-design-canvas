import React from "react";
import { Link } from "react-router-dom";
import { SERVICE_NAMES, SERVICE_REFERRALS, type ServicePath } from "@/data/serviceLinks";

/**
 * The two services a reader is most likely to need when this one is not quite
 * right. A sentence inside the existing fit section, not a section of its own,
 * so it does not push the call to action further down the page.
 */
const ServiceReferrals: React.FC<{ from: ServicePath; className?: string }> = ({ from, className }) => (
  <p className={className}>
    {SERVICE_REFERRALS[from].map(({ before, to, after }, i) => (
      <React.Fragment key={to}>
        {i > 0 && " "}
        {before}
        <Link to={to} className="text-primary font-semibold underline underline-offset-2 hover:text-primary/80">
          {SERVICE_NAMES[to]}
        </Link>
        {after}
      </React.Fragment>
    ))}
  </p>
);

export default ServiceReferrals;
