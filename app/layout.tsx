import { LibraryProvider } from "@/components/library-provider";
import "./globals.css";

export const metadata = {
  title: "한입 링크",
  description: "폴더별로 모아 보는 나만의 북마크",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <LibraryProvider>{children}</LibraryProvider>
      </body>
    </html>
  );
}
