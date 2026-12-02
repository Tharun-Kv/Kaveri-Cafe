import Link from "next/link";
import { ArrowUpRight, Users } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { siteConfig } from "@/lib/site-data";
import { CateringEnquiryForm } from "./catering-enquiry-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "South Indian Catering & Bulk Orders",
  "Enquire about South Indian catering and bulk orders from Kaveri Cafe. Menu, pricing and availability are confirmed by the cafe.",
  "/catering"
);

export default function CateringPage() {
  return (
    <div className="inner-page catering-page">
      <PageHeading
        eyebrow="MADE FOR SHARING"
        title="Catering & bulk orders."
        description="Planning food for a gathering, team or celebration? Share what you need and the café will confirm availability, delivery details and pricing."
      />
      <div className="catering-layout">
        <aside className="catering-aside">
          <span className="catering-icon"><Users size={22} /></span>
          <span className="eyebrow"><i /> A TABLE FOR MORE</span>
          <h2>Bring a little<br /><em>Kaveri</em> to the gathering.</h2>
          <p>Request South Indian vegetarian dishes for your group. Tell us the approximate number of servings and what you have in mind.</p>
          <div className="catering-confirm-note">
            <span>✳</span>
            <p>There is no published minimum quantity or bulk pricing yet. The café will confirm the menu, quote and fulfilment details.</p>
          </div>
          <Link href="/menu" className="text-link">Explore the menu <ArrowUpRight size={14} /></Link>
        </aside>
        <CateringEnquiryForm />
      </div>
      <p className="catering-availability-note">
        {siteConfig.ordering.cateringEnabled
          ? "Catering enquiries are welcome. Submitting this form prepares a message for the café; it does not confirm an order."
          : "Catering enquiries are not currently enabled."}
      </p>
    </div>
  );
}
