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
  folderIds,
  type Bookmark,
} from "@/lib/bookmarks";

const storageKey = "onebite-links";

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  return () => window.removeEventListener("storage", refresh);
}
function snapshot(key = storageKey) {
  try {
    return localStorage.getItem(key);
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

const folderKey = "onebite-folders";
const folderSnapshot = () => snapshot(folderKey);

function readFolders(data: string | null): Record<string, string> {
  try {
    const saved = { ...folderIds, ...JSON.parse(data ?? "{}") };
    return Object.fromEntries(
      Object.entries(saved).filter(
        ([name, id]) => typeof id === "string" && (id === folderIds[name] || id.startsWith("custom-")),
      ),
    ) as Record<string, string>;
  } catch {
    return { ...folderIds };
  }
}

function saveFolders(ids: Record<string, string>) {
  // Keep deleted default folders hidden when merging with the built-in list.
  const changes: Record<string, string | null> = { ...ids };
  for (const name of Object.keys(folderIds)) {
    if (ids[name] === folderIds[name]) delete changes[name];
    else if (!Object.hasOwn(ids, name)) changes[name] = null;
  }
  localStorage.setItem(folderKey, JSON.stringify(changes));
  window.dispatchEvent(new Event("storage"));
}

type Library = {
  foldersReady: boolean;
  folders: string[];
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
  const saved = useSyncExternalStore<string | null | undefined>(subscribe, folderSnapshot, () => undefined);
  const ids = readFolders(saved ?? null);
  const folders = Object.keys(ids);
  const folder = folders.find((name) => ids[name] === id) ?? "All";
  const data = useSyncExternalStore(subscribe, snapshot, () => null);

  const links = [...readSaved(data), ...examples.map((link) =>
    ids[link.folder] === folderIds[link.folder] ? link : { ...link, folder: "All" },
  )];
  const [oldest, setOldest] = useState(false);
  function addFolder(name: string) {
    const latest = readFolders(folderSnapshot());
    if (name === "All" || name === "전체 링크" || Object.hasOwn(latest, name)) {
      return "이미 사용 중인 폴더 이름입니다.";
    }
    try {
      saveFolders({ ...latest, [name]: "custom-" + crypto.randomUUID() });
    } catch {
      return "폴더를 저장하지 못했습니다. 브라우저 저장 권한을 확인해 주세요.";
    }
  }

  function deleteFolder(name: string, targetId: string) {
    try {
      const latest = readFolders(localStorage.getItem(folderKey));
      if (latest[name] !== targetId) return "폴더가 변경되었습니다. 다시 확인해 주세요.";
      const original = localStorage.getItem(storageKey);
      const bookmarks = readSaved(original);
      if (bookmarks.some((link) => link.folder === name)) {
        const updated = bookmarks.map((link) =>
          link.folder === name ? { ...link, folder: "All" } : link,
        );
        localStorage.setItem(storageKey, JSON.stringify(updated));
      }
      delete latest[name];
      try {
        saveFolders(latest);
      } catch (error) {
        if (original !== null) localStorage.setItem(storageKey, original);
        throw error;
      }
    } catch {
      return "폴더를 삭제하지 못했습니다. 브라우저 저장 권한을 확인해 주세요.";
    }
    if (id === targetId) router.replace("/");
  }

  function add(link: Bookmark) {
    localStorage.setItem(
      storageKey,
      JSON.stringify([link, ...readSaved(snapshot())]),
    );
    window.dispatchEvent(new Event("storage"));
    setOldest(false);
    router.push(folderPath(link.folder, ids));
  }
  return (
    <Context.Provider value={{ links, folders, foldersReady: saved !== undefined, folder, add, oldest, setOldest }}>
      <Header addFolder={addFolder} />
      <div className="workspace">
        <Sidebar deleteFolder={deleteFolder} folders={folders} ids={ids} links={links} current={folder} />
        <main>{children}</main>
      </div>
    </Context.Provider>
  );
}
