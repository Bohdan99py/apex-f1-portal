import type { Metadata } from "next";
import { AuthForm } from "@/components/site/AuthForm";

export const metadata: Metadata = {
  title: "Sign in | Apex",
  description: "Sign in to the Formula 1 fan account.",
};

export default function LoginPage() {
  return (
    <div className="px-4 pb-16 pt-[calc(var(--header-h)+1.75rem)] sm:px-6 sm:pb-24 sm:pt-[calc(var(--header-h)+3rem)]">
      <AuthForm mode="login" />
    </div>
  );
}
