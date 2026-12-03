import Link from "next/link";
import { PageHead } from "@/components/Bits";

export default function NotFound() {
  return (
    <div className="pb-10 md:pb-16">
      <PageHead title="That page is not on the plan" intro="The link may be old, or the address has a typo.">
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link href="/" className="btn btn-sun">
          Go to the home page
        </Link>
        <Link href="/services" className="btn btn-on-dark">
          See services
        </Link>
      </div>
      </PageHead>
    </div>
  );
}
