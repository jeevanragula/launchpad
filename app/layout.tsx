import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Launchpad — Learn with curiosity",
  description: "A calm, guided NCERT learning companion for children and parents.",
  applicationName: "Launchpad",
  viewport: "width=device-width, initialScale: 1"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}