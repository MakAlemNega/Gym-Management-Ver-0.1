import AuthEntry from "@/app/components/AuthEntry";

export const metadata = { title: "Create account" };
export const dynamic = "force-dynamic";

export default function SignUpPage() {
  return <AuthEntry mode="sign-up" />;
}
