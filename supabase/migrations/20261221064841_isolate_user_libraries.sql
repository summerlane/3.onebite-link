alter table public.folders enable row level security;
alter table public.links enable row level security;

create index folders_user_id_idx on public.folders (user_id);
create index links_user_id_idx on public.links (user_id);

create policy own_folders on public.folders
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy own_links on public.links
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and (
      folder_id is null or exists (
        select 1 from public.folders where id = links.folder_id
          and user_id = (select auth.uid())
      )
    )
  );
