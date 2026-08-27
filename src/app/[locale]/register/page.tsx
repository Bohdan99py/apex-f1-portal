import type { Metadata } from "next";
import { AuthForm } from "@/components/site/AuthForm";

export const metadata: Metadata = {
  title: "Sign up | Apex",
  description: "Create a fan account: comments, reactions and the paddock chat.",
};

export default function RegisterPage() {
  return (
    <div className="px-4 pb-24 pt-[calc(var(--header-h)+3rem)] sm:px-6">
      <AuthForm mode="register" />
    </div>
  );
}
