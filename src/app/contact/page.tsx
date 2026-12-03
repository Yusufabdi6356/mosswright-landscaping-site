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

      <section className="wrap pt-10 pb-10 md:pt-16 md:pb-16">
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="card px-5 py-7 sm:p-10 lg:col-span-7">
            <ContactForm />
          </div>

          <aside aria-labelledby="reach-heading" className="lg:col-span-5">
            <div className="on-dark rounded-[28px] bg-spruce p-6 text-paper sm:p-9">
              <h2 id="reach-heading" className="font-display text-h3">
                Other ways to reach us
              </h2>
              <ul className="mt-6 space-y-5">
                <li className="flex gap-3">
                  <Phone aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-sun" />
                  <div>
                    <p className="font-bold">Phone</p>
                    <a className="link" href={business.phoneHref}>
                      {business.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Mail aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-sun" />
                  <div>
                    <p className="font-bold">Email</p>
                    <a className="link break-all" href={`mailto:${business.email}`}>
                      {business.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <MapPin aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-sun" />
                  <div>
                    <p className="font-bold">Yard and office</p>
                    <p>
                      {business.street}, {business.town}, {business.region}
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Clock aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-sun" />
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
            <div className="mt-5 rounded-[28px] bg-blush p-6 text-spruce sm:p-9">
              <p className="font-display text-h3">Planning a new garden?</p>
              <p className="mt-2">
                The <Link href="/quote" className="link font-bold">quote form</Link> asks about size, budget and timing,
                so the first call can be about your yard instead of paperwork.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
