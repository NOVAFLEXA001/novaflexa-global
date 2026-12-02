import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOVAFLEXA GLOBAL | Institutional Intelligence",
  description: "Institutional Intelligence & Smart Money Analytics.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
