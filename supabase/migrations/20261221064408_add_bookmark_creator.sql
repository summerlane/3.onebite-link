truncate table public.links, public.folders;

alter table public.folders
  add column user_id uuid not null default auth.uid() references auth.users (id);

alter table public.links
  add column user_id uuid not null default auth.uid() references auth.users (id);

-- A supplied user_id would otherwise override the column default.
create function public.set_bookmark_creator()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    new.user_id := auth.uid();
  else
    new.user_id := old.user_id;
  end if;
  return new;
end;
$$;

create trigger set_folder_creator
  before insert or update of user_id on public.folders
  for each row execute function public.set_bookmark_creator();

create trigger set_link_creator
  before insert or update of user_id on public.links
  for each row execute function public.set_bookmark_creator();
