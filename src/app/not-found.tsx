import Link from "next/link";
import { PageHeading } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHeading title="Page not found">That page does not exist or has moved.</PageHeading>
      <Link href="/fields" className="inline-flex min-h-11 items-center underline">
        See all fields
      </Link>
    </>
  );
}
