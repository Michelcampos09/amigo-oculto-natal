-- Adiciona o campo de observações em cada participante
alter table public.participantes
  add column if not exists observacoes text not null default '';

-- Permite atualizar observações e remover participantes usando o acesso simplificado do admin
drop policy if exists "Admin pode atualizar observações dos participantes" on public.participantes;
create policy "Admin pode atualizar observações dos participantes"
  on public.participantes
  for update
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "Admin pode remover participantes" on public.participantes;
create policy "Admin pode remover participantes"
  on public.participantes
  for delete
  to anon, authenticated
  using (true);
