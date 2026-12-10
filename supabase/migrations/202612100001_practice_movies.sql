create table public.practice_movies (
  id bigint generated always as identity primary key,
  title text not null check (length(btrim(title)) between 1 and 120),
  genre text not null check (length(btrim(genre)) between 1 and 50),
  release_year integer not null check (release_year between 1888 and 2100)
);
alter table public.practice_movies enable row level security;
revoke all on table public.practice_movies from public, anon, authenticated;
grant select on table public.practice_movies to anon, authenticated;
create policy "Fictional demo catalog is readable" on public.practice_movies
for select to anon, authenticated using (true);
insert into public.practice_movies(title,genre,release_year) values
('El faro de papel','Aventura',2024),
('La estación de las nubes','Ciencia ficción',2025),
('Domingo sin reloj','Comedia',2023);
