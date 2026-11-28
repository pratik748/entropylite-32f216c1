-- Cadence remains append-only. Only authenticated administrators may publish.
-- No Edge Function, service-role key or new table is introduced.
grant insert on public.cadence_entries to authenticated;

drop policy if exists "cadence_admin_publish" on public.cadence_entries;
create policy "cadence_admin_publish"
  on public.cadence_entries
  for insert
  to authenticated
  with check (public.is_admin());
