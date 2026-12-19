"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";

type Props = { href: string; children: ReactNode; onNavigate?: () => void };

function ReferralLink({ href, children, onNavigate }: Props) {
  const query = useSearchParams().toString();
  return <Link onNavigate={onNavigate} href={query ? `${href}?${query}` : href}>{children}</Link>;
}

export default function CampaignLink(props: Props) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <ReferralLink {...props} />
    </Suspense>
  );
}
