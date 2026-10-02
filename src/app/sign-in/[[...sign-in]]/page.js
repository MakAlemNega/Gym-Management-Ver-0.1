import AuthEntry from "@/app/components/AuthEntry";

export const metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

export default function SignInPage() {
  return <AuthEntry mode="sign-in" />;
}
