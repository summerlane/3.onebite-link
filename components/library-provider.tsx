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
import type { Bookmark } from "@/lib/bookmarks";

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  return () => window.removeEventListener("storage", refresh);
}
function snapshot(key: string) {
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

function readFolders(data: string | null): Record<string, string> {
  try {
    const saved = JSON.parse(data ?? "{}");
    return Object.fromEntries(
      Object.entries(saved).filter(
        (entry): entry is [string, string] =>
          typeof entry[1] === "string" && entry[1].startsWith("custom-"),
      ),
    );
  } catch {
    return {};
  }
}

function saveFolders(folderKey: string, ids: Record<string, string>) {
  localStorage.setItem(folderKey, JSON.stringify(ids));
  window.dispatchEvent(new Event("storage"));
}

type Folder = { id: number; name: string };

const linkColumns = "id, url, title, description, tumbnail_url, folder_id";
type LinkRow = {
  id: number;
  url: string;
  title: string | null;
  description: string | null;
  tumbnail_url: string | null;
  folder_id: number | null;
};

type Library = {
  dbFolders: Folder[];
  canAdd: boolean;
  foldersReady: boolean;
  folders: string[];
  links: Bookmark[];
  folder: string;
  add: (link: Omit<Bookmark, "folder">, folderId: number | null) => Promise<void>;
  edit: (link: Bookmark, changes: LinkEdits) => Promise<string | undefined>;
  remove: (link: Bookmark) => Promise<string | undefined>;
  oldest: boolean;
  setOldest: (value: boolean) => void;
};
const Context = createContext<Library | "loading" | "signed-out" | null>(null);

export function LibraryContent({ children }: { children: React.ReactNode }) {
  const library = useContext(Context);
  if (library === "loading") return <p role="status">로그인 정보를 확인하고 있습니다.</p>;
  if (library === "signed-out") return <a href="/login">로그인하기</a>;
  return children;
}

export function useLibrary() {
  const library = useContext(Context);
  if (!library || typeof library === "string") throw new Error("Missing authenticated library");
  return library;
}
export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [userId, setUserId] = useState<string | null>();

  useEffect(() => {
    const { data: { subscription } } = createClient().auth.onAuthStateChange(
      (_, session) => setUserId(session?.user.id ?? null),
    );
    return () => subscription.unsubscribe();
  }, []);

  if (!userId) {
    return (
      <Context.Provider value={userId === undefined ? "loading" : "signed-out"}>
        {children}
      </Context.Provider>
    );
  }

  return <UserLibrary key={userId} userId={userId}>{children}</UserLibrary>;
}

function UserLibrary({ userId, children }: { userId: string; children: React.ReactNode }) {
  const storageKey = `onebite-links:${userId}`;
  const folderKey = `onebite-folders:${userId}`;
  const folderSnapshot = () => snapshot(folderKey);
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
          .eq("user_id", userId)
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
  }, [userId]);

  const [linkRows, setLinkRows] = useState<LinkRow[]>([]);
  const [linkStatus, setLinkStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let active = true;
    async function loadLinks() {
      try {
        const { data, error } = await createClient()
          .from("links")
          .select(linkColumns)
          .eq("user_id", userId)
          .order("created_at", { ascending: false })
          .order("id", { ascending: false });
        if (!active) return;
        if (error) throw error;
        setLinkRows(data);
        setLinkStatus("ready");
      } catch {
        if (active) setLinkStatus("error");
      }
    }
    loadLinks();
    return () => { active = false; };
  }, [userId]);

  const localIds = readFolders(saved ?? null);
  const remoteIds = Object.fromEntries(rows.map(({ id, name }) => [name, "custom-db-" + id]));
  const ids = { ...localIds, ...remoteIds };
  const folders = Object.keys(localIds)
    .filter((name) => !Object.hasOwn(remoteIds, name))
    .concat(rows.map(({ name }) => name));
  const folder = folders.find((name) => ids[name] === id) ?? "All";
  const data = useSyncExternalStore(subscribe, () => snapshot(storageKey), () => null);

  const namesById = new Map(folders.map((name) => [ids[name], name]));
  const bookmarks = readSaved(data);
  const links: Bookmark[] = [
    ...linkRows.flatMap((row) => {
      const url = URL.parse(row.url);
      if (!url || !["https:", "http:"].includes(url.protocol)) return [];
      return [{
        id: row.id,
        folderId: row.folder_id,
        url: row.url,
        title: row.title || url.hostname,
        description: row.description ?? undefined,
        thumbnail: row.tumbnail_url ?? undefined,
        folder: namesById.get("custom-db-" + row.folder_id) ?? "All",
      }];
    }),
    ...bookmarks,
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
        saveFolders(folderKey, updatedIds);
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

  async function edit(link: Bookmark, changes: LinkEdits) {
    const { folder, description } = changes;
    const title = changes.title.trim();
    if (!title) return "제목을 입력해 주세요.";
    if (link.id !== undefined) {
      const folderId = folder === "All" ? null : Number(folder);
      if (folderId !== null && !rows.some((row) => row.id === folderId)) {
        return "폴더를 다시 선택해 주세요.";
      }
      try {
        const { data, error } = await createClient()
          .from("links")
          .update({ title, description: description || null, folder_id: folderId })
          .eq("id", link.id)
          .select(linkColumns)
          .single();
        if (error) throw error;
        setLinkRows((current) => current.map((row) => row.id === link.id ? data : row));
        return;
      } catch {
        return "링크를 수정하지 못했습니다. 다시 시도해 주세요.";
      }
    }
    if (folder !== "All" && !folders.includes(folder)) return "폴더를 다시 선택해 주세요.";
    try {
      const index = bookmarks.indexOf(link);
      if (index === -1 || folderSnapshot() !== saved || snapshot(storageKey) !== data) {
        return "목록이 변경되었습니다. 다시 선택해 주세요.";
      }
      const updated = [...bookmarks];
      updated[index] = { ...link, title, description, folder };
      localStorage.setItem(storageKey, JSON.stringify(updated));
      window.dispatchEvent(new Event("storage"));
    } catch {
      return "링크를 수정하지 못했습니다. 브라우저 저장 권한을 확인해 주세요.";
    }
  }

  async function remove(link: Bookmark) {
    if (link.id !== undefined) {
      try {
        const { error } = await createClient()
          .from("links")
          .delete()
          .eq("id", link.id)
          .select("id")
          .single();
        if (error) throw error;
        setLinkRows((current) => current.filter((row) => row.id !== link.id));
        return;
      } catch {
        return "링크를 삭제하지 못했습니다. 새로고침 후 다시 시도해 주세요.";
      }
    }

    try {
      const index = bookmarks.indexOf(link);
      if (index === -1 || localStorage.getItem(storageKey) !== data) {
        return "목록이 변경되었습니다. 다시 선택해 주세요.";
      }
      const remaining = bookmarks.filter((_, i) => i !== index);
      localStorage.setItem(storageKey, JSON.stringify(remaining));
      window.dispatchEvent(new Event("storage"));
    } catch {
      return "링크를 삭제하지 못했습니다. 브라우저 저장 권한을 확인해 주세요.";
    }
  }

  const add: Library["add"] = async (link, folderId) => {
    const { data, error } = await createClient()
      .from("links")
      .insert({
        url: link.url,
        title: link.title,
        description: link.description ?? null,
        tumbnail_url: link.thumbnail ?? null,
        folder_id: folderId,
      })
      .select(linkColumns)
      .single();
    if (error) throw error;
    setLinkRows((current) => [data, ...current]);
    setOldest(false);
    router.push(folderId === null ? "/" : "/folder/custom-db-" + folderId);
  };
  const canAdd = folderStatus === "ready" && linkStatus !== "loading";
  return (
    <Context.Provider value={{ links, folders, dbFolders: rows, canAdd, foldersReady: saved !== undefined && folderStatus !== "loading", folder, add, edit, remove, oldest, setOldest }}>
      <Header addFolder={addFolder} ready={folderStatus === "ready"} />
      {folderStatus === "error" && <p role="alert">폴더를 불러오지 못했습니다. 새로고침해 주세요.</p>}
      <div className="workspace">
        <Sidebar updateFolder={updateFolder} folders={folders} ids={ids} links={links} current={folder} />
        <main>
          {linkStatus === "error" && <p role="alert">링크를 불러오지 못했습니다. 새로고침해 주세요.</p>}
          {children}
        </main>
      </div>
    </Context.Provider>
  );
}
