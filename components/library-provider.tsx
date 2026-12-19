"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  useState,
} from "react";
import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { useRouter, useParams } from "next/navigation";
import {
  examples,
  folderPath,
  folders,
  folderIds,
  type Bookmark,
} from "@/lib/bookmarks";

const storageKey = "onebite-links";

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  return () => window.removeEventListener("storage", refresh);
}
function snapshot() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}
function readSaved(data: string | null): Bookmark[] {
  try {
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

type Library = {
  links: Bookmark[];
  folder: string;
  add: (link: Bookmark) => void;
  oldest: boolean;
  setOldest: (value: boolean) => void;
};
const Context = createContext<Library | null>(null);
export function useLibrary() {
  const library = useContext(Context);
  if (!library) throw new Error("Missing LibraryProvider");
  return library;
}
export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { id } = useParams();
  const folder = folders.find((name) => folderIds[name] === id) ?? "All";
  const data = useSyncExternalStore(subscribe, snapshot, () => null);

  const links = [...readSaved(data), ...examples];
  const [oldest, setOldest] = useState(false);
  function add(link: Bookmark) {
    localStorage.setItem(
      storageKey,
      JSON.stringify([link, ...readSaved(snapshot())]),
    );
    window.dispatchEvent(new Event("storage"));
    setOldest(false);
    router.push(folderPath(link.folder));
  }
  return (
    <Context.Provider value={{ links, folder, add, oldest, setOldest }}>
      <Header />
      <div className="workspace">
        <Sidebar links={links} current={folder} />
        <main>{children}</main>
      </div>
    </Context.Provider>
  );
}
