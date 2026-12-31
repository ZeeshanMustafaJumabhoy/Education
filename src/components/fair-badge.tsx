import Image from "next/image";

/** Small one-line version for the opening animation and the welcome form. */
export function FairBadge({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-center justify-center gap-2 rounded-full border-[3px] border-ink bg-card px-4 py-1 font-bold text-ink ${className}`}>
      <Image src="/logos/discover-ed-mark.svg" alt="" width={751} height={668} loading="eager" className="w-7" />
      Discover ED 2.0
      <Image src="/logos/kpsiaj-mark.svg" alt="KPSIAJ Youth Forum" width={500} height={879} loading="eager" className="h-8 w-auto" />
    </p>
  );
}
