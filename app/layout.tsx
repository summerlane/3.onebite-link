import type { Metadata } from "next";
import "./globals.css";

const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (deploymentHost ? `https://${deploymentHost}` : `http://localhost:${process.env.PORT || 3000}`),
  ),
  applicationName: "한입 링크",
  title: "한입 링크",
  description: "폴더별로 모아 보는 나만의 북마크",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        {children}
      </body>
    </html>
  );
}
