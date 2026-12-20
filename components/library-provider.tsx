"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  useState,
} from "react";
import { createClient } from "@/utils/supabase/client";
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

type LinkEdits = Pick<Bookmark, "title" | "description" | "folder">;
const editsKey = "onebite-example-edits";
const editsSnapshot = () => snapshot(editsKey);

function readEdits(data: string | null): Record<string, LinkEdits> {
  try {
    return JSON.parse(data ?? "{}") ?? {};
  } catch {
    return {};
  }
}

const hiddenKey = "onebite-hidden-examples";
const hiddenSnapshot = () => snapshot(hiddenKey);

function hiddenExamples(data: string | null): string[] {
  try {
    const urls = JSON.parse(data ?? "[]");
    return Array.isArray(urls) ? urls : [];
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
        ([, id]) => typeof id === "string" &&
          (Object.values(folderIds).includes(id) || id.startsWith("custom-")),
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

type Folder = { id: number; name: string };

type Library = {
  foldersReady: boolean;
  folders: string[];
  links: Bookmark[];
  folder: string;
  add: (link: Bookmark) => void;
  edit: (link: Bookmark, changes: LinkEdits) => string | undefined;
  remove: (link: Bookmark) => string | undefined;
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
  const [rows, setRows] = useState<Folder[]>([]);
  const [folderStatus, setFolderStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let active = true;
    async function loadFolders() {
      try {
        const { data, error } = await createClient()
          .from("folders")
          .select("id, name")
          .order("created_at")
          .order("id");
        if (!active) return;
        if (error) throw error;
        setRows(data);
        setFolderStatus("ready");
      } catch {
        if (active) setFolderStatus("error");
      }
    }
    loadFolders();
    return () => { active = false; };
  }, []);

  const localIds = readFolders(saved ?? null);
  const remoteIds = Object.fromEntries(rows.map(({ id, name }) => [name, "custom-db-" + id]));
  const ids = { ...localIds, ...remoteIds };
  const folders = Object.keys(localIds)
    .filter((name) => !Object.hasOwn(remoteIds, name))
    .sort((a, b) => (Number(ids[a]) || Infinity) - (Number(ids[b]) || Infinity))
    .concat(rows.map(({ name }) => name));
  const folder = folders.find((name) => ids[name] === id) ?? "All";
  const data = useSyncExternalStore(subscribe, snapshot, () => null);

  const namesById = new Map(folders.map((name) => [ids[name], name]));
  const hidden = hiddenExamples(useSyncExternalStore(subscribe, hiddenSnapshot, () => null));
  const editData = useSyncExternalStore(subscribe, editsSnapshot, () => null);
  const edits = readEdits(editData);
  const bookmarks = readSaved(data);
  const links = [
    ...bookmarks,
    ...examples.filter((link) => !hidden.includes(link.url)).map((link) => ({
      ...link,
      ...edits[link.url],
      folder: namesById.get(edits[link.url]?.folder ?? folderIds[link.folder]) ?? "All",
    })),
  ];
  const [oldest, setOldest] = useState(false);
  async function addFolder(name: string) {
    if (name === "All" || name === "전체 링크" || Object.hasOwn(ids, name)) {
      return "이미 사용 중인 폴더 이름입니다.";
    }
    try {
      const { data, error } = await createClient()
        .from("folders")
        .insert({ name })
        .select("id, name")
        .single();
      if (error) throw error;
      setRows((current) => [...current, data]);
    } catch {
      return "폴더를 저장하지 못했습니다. 다시 시도해 주세요.";
    }
  }

  async function updateFolder(name: string, targetId: string, newName?: string) {
    const next = newName?.trim();
    if (next === "") return "폴더 이름을 입력해 주세요.";
    if (next === name) return;
    if (next && (next === "All" || next === "전체 링크" || Object.hasOwn(ids, next))) {
      return "이미 사용 중인 폴더 이름입니다.";
    }

    const remote = rows.find((row) => "custom-db-" + row.id === targetId);
    if (remote) {
      if (remote.name !== name) return "폴더를 다시 확인해 주세요.";
      try {
        const table = createClient().from("folders");
        const mutation = next ? table.update({ name: next }) : table.delete();
        const { data, error } = await mutation
          .eq("id", remote.id)
          .eq("name", name)
          .select("id, name")
          .single();
        if (error) throw error;
        setRows((current) => next
          ? current.map((row) => row.id === remote.id ? data : row)
          : current.filter((row) => row.id !== remote.id)
        );
        if (!next && id === targetId) router.replace("/");
      } catch {
        if (!next) return "폴더를 삭제하지 못했습니다. 새로고침 후 다시 시도해 주세요.";
        return "폴더 이름을 수정하지 못했습니다. 새로고침 후 다시 시도해 주세요.";
      }
    }

    try {
      const latest = readFolders(localStorage.getItem(folderKey));
      if (!remote && latest[name] !== targetId) return "폴더가 변경되었습니다. 다시 확인해 주세요.";
      const original = localStorage.getItem(storageKey);
      const bookmarks = readSaved(original);
      if (bookmarks.some((link) => link.folder === name)) {
        const updated = bookmarks.map((link) =>
          link.folder === name ? { ...link, folder: next ?? "All" } : link,
        );
        localStorage.setItem(storageKey, JSON.stringify(updated));
      }
      if (remote) {
        window.dispatchEvent(new Event("storage"));
        return;
      }
      const updatedIds = Object.fromEntries(
        Object.entries(latest).flatMap(([key, value]) => {
          if (key !== name) return [[key, value]];
          return next ? [[next, value]] : [];
        }),
      );
      try {
        saveFolders(updatedIds);
      } catch (error) {
        if (original !== null) localStorage.setItem(storageKey, original);
        throw error;
      }
    } catch {
      if (remote) return "폴더 변경은 완료했지만 브라우저에 저장된 링크를 갱신하지 못했습니다.";
      return "폴더 변경 사항을 저장하지 못했습니다. 브라우저 저장 권한을 확인해 주세요.";
    }
    if (!next && id === targetId) router.replace("/");
  }

  function edit(link: Bookmark, changes: LinkEdits) {
    const { folder, description } = changes;
    const title = changes.title.trim();
    if (!title) return "제목을 입력해 주세요.";
    if (folder !== "All" && !folders.includes(folder)) return "폴더를 다시 선택해 주세요.";
    try {
      if (!links.includes(link) || folderSnapshot() !== saved ||
          snapshot() !== data || editsSnapshot() !== editData) {
        return "목록이 변경되었습니다. 다시 선택해 주세요.";
      }
      const index = bookmarks.indexOf(link);
      if (index === -1) {
        // Example links follow folder renames through their stable folder IDs.
        localStorage.setItem(editsKey, JSON.stringify({
          ...edits,
          [link.url]: { title, description, folder: ids[folder] ?? "All" },
        }));
      } else {
        const updated = [...bookmarks];
        updated[index] = { ...link, title, description, folder };
        localStorage.setItem(storageKey, JSON.stringify(updated));
      }
      window.dispatchEvent(new Event("storage"));
    } catch {
      return "링크를 수정하지 못했습니다. 브라우저 저장 권한을 확인해 주세요.";
    }
  }

  function remove(link: Bookmark) {
    if (!links.includes(link)) return "목록이 변경되었습니다. 다시 선택해 주세요.";
    try {
      const index = bookmarks.indexOf(link);
      if (index === -1) {
        const urls = hiddenExamples(localStorage.getItem(hiddenKey));
        localStorage.setItem(hiddenKey, JSON.stringify([...urls, link.url]));
      } else {
        // The index identifies one occurrence, even for identical saved links.
        if (localStorage.getItem(storageKey) !== data) {
          return "목록이 변경되었습니다. 다시 선택해 주세요.";
        }
        const remaining = bookmarks.filter((_, i) => i !== index);
        localStorage.setItem(storageKey, JSON.stringify(remaining));
      }
      window.dispatchEvent(new Event("storage"));
    } catch {
      return "링크를 삭제하지 못했습니다. 브라우저 저장 권한을 확인해 주세요.";
    }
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
    <Context.Provider value={{ links, folders, foldersReady: saved !== undefined && folderStatus !== "loading", folder, add, edit, remove, oldest, setOldest }}>
      <Header addFolder={addFolder} ready={folderStatus === "ready"} />
      {folderStatus === "error" && <p role="alert">폴더를 불러오지 못했습니다. 새로고침해 주세요.</p>}
      <div className="workspace">
        <Sidebar updateFolder={updateFolder} folders={folders} ids={ids} links={links} current={folder} />
        <main>{children}</main>
      </div>
    </Context.Provider>
  );
}
