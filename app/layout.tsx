import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Launchpad — Learn with curiosity",
  description: "A calm, guided NCERT learning companion for children and parents.",
  applicationName: "Launchpad"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#182b35"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}