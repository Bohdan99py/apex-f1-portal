import type { Metadata } from "next";
import { AuthForm } from "@/components/site/AuthForm";

export const metadata: Metadata = {
  title: "Sign in | Apex",
  description: "Sign in to the Formula 1 fan account.",
};

export default function LoginPage() {
  return (
    <div className="px-4 pb-24 pt-[calc(var(--header-h)+3rem)] sm:px-6">
      <AuthForm mode="login" />
    </div>
  );
}
