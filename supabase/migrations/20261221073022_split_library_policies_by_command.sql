drop policy own_folders on public.folders;

create policy select_own_folders on public.folders
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy insert_own_folders on public.folders
  for insert to authenticated
  with check (user_id = (select auth.uid()));

create policy update_own_folders on public.folders
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy delete_own_folders on public.folders
  for delete to authenticated
  using (user_id = (select auth.uid()));

drop policy own_links on public.links;

create policy select_own_links on public.links
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy insert_own_links on public.links
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (
      folder_id is null or exists (
        select 1 from public.folders where id = links.folder_id
          and user_id = (select auth.uid())
      )
    )
  );

create policy update_own_links on public.links
  for update to authenticated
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

create policy delete_own_links on public.links
  for delete to authenticated
  using (user_id = (select auth.uid()));
