import { pageMetadata } from "@/lib/metadata";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { createClient } from "@/utils/supabase/server";

export const metadata = pageMetadata(
  "할 일",
  "등록한 할 일 목록을 확인하세요.",
  "/todos",
);

async function TodoList() {
  const supabase = createClient(await cookies());
  const { data: todos, error } = await supabase.from("todos").select("id, name");

  if (error) return <p>할 일을 불러오지 못했습니다.</p>;
  if (!todos.length) return <p>등록된 할 일이 없습니다.</p>;

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.name}</li>
      ))}
    </ul>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<p>할 일을 불러오는 중입니다…</p>}>
      <TodoList />
    </Suspense>
  );
}
