-- Tabela de configurações do Amigo Oculto (observações da organização)
create table if not exists public.configuracoes (
  id integer primary key check (id = 1),
  observacoes text not null default '',
  atualizado_em timestamptz not null default now()
);

-- Registro único inicial (idempotente)
insert into public.configuracoes (id, observacoes)
values (1, '')
on conflict (id) do nothing;

-- Habilita Row Level Security
alter table public.configuracoes enable row level security;

-- Qualquer visitante pode ler as observações
drop policy if exists "Leitura pública das observações" on public.configuracoes;
create policy "Leitura pública das observações"
  on public.configuracoes
  for select
  to anon, authenticated
  using (true);

-- Apenas administrador autenticado pode criar o registro único
drop policy if exists "Admin pode inserir observações" on public.configuracoes;
create policy "Admin pode inserir observações"
  on public.configuracoes
  for insert
  to authenticated
  with check (id = 1);

-- Apenas administrador autenticado pode atualizar as observações
drop policy if exists "Admin pode atualizar observações" on public.configuracoes;
create policy "Admin pode atualizar observações"
  on public.configuracoes
  for update
  to authenticated
  using (id = 1)
  with check (id = 1);
