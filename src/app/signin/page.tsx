import SignInPage from "@/components/signin/SignInPage";
import { createPageMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";

export const metadata = createPageMetadata({
  title: "Sign in",
  description: "Sign in to your Kribana account.",
  path: routes.signIn,
  noIndex: true,
});

export default function SignInRoute() {
  return <SignInPage />;
}
