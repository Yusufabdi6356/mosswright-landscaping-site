import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHead } from "@/components/Bits";
import { ContactForm } from "@/components/ContactForm";
import { business } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Call, email or send Mosswright a message. We reply within two working days and walk sites in Wrenhollow and nearby towns.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHead
        title="Talk to the crew"
        intro="Questions about a plan, a care visit or a quote you already have. For a new project, the quote form gets us the details faster."
      />

      <section className="py-14 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside aria-labelledby="reach-heading" className="lg:col-span-5">
            <div className="rounded-[var(--radius-panel)] bg-spruce p-6 text-paper on-dark md:p-8">
              <h2 id="reach-heading" className="font-display text-h3">
                Other ways to reach us
              </h2>
              <ul className="mt-6 space-y-5">
                <li className="flex gap-3">
                  <Phone aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-flag" />
                  <div>
                    <p className="font-bold">Phone</p>
                    <a className="link" href={business.phoneHref}>
                      {business.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Mail aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-flag" />
                  <div>
                    <p className="font-bold">Email</p>
                    <a className="link break-all" href={`mailto:${business.email}`}>
                      {business.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <MapPin aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-flag" />
                  <div>
                    <p className="font-bold">Yard and office</p>
                    <p>
                      {business.street}, {business.town}, {business.region}
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Clock aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-flag" />
                  <div>
                    <p className="font-bold">Hours</p>
                    {business.hours.map((h) => (
                      <p key={h.days}>
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>
            </div>
            <div className="mt-6 border-l-[3px] border-flag pl-5">
              <p className="font-bold">Planning a new garden?</p>
              <p className="mt-1 text-shale">
                The <Link href="/quote" className="link text-spruce">quote form</Link> asks about size, budget and timing,
                so the first call can be about your yard instead of paperwork.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
