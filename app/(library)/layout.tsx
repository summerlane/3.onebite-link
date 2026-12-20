import { LibraryProvider } from "@/components/library-provider";

export default function LibraryLayout({ children }: LayoutProps<"/">) {
  return <LibraryProvider>{children}</LibraryProvider>;
}
