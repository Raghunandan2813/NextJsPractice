import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | Chohort1 App",
  description: "Access your account with our secure login portal.",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
