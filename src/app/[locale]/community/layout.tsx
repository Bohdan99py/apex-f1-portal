import type { ReactNode } from "react";
import { CommunitySubNav } from "@/components/f1/CommunitySubNav";

export default function CommunityLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-[calc(var(--header-h)+1.5rem)] sm:px-6 sm:pb-24 sm:pt-[calc(var(--header-h)+2.5rem)]">
      <CommunitySubNav />
      <div className="mt-8">{children}</div>
    </div>
  );
}
