import type { ReactNode } from "react";

export const metadata = {
  title: "Marketing Agency in India | Ardent Co.",
  description:
    "Ardent Co. is a communications and public policy advisory firm in India. We help organisations build a strong public presence through PR, digital communications and public policy research.",
};

export default function MarketingAgencyLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
