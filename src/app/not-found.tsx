import Link from "next/link";
import { PageHead } from "@/components/Bits";

export default function NotFound() {
  return (
    <PageHead title="That page is not on the plan" intro="The link may be old, or the address has a typo.">
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link href="/services" className="btn btn-secondary">
          See services
        </Link>
      </div>
    </PageHead>
  );
}
