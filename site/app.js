import config from './config.js';
const query = document.querySelector('#query');
const status = document.querySelector('#status');
const movies = document.querySelector('#movies');
const retry = document.querySelector('#retry');
let catalog = null;
const normalize = (value) => value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
function render() {
  if (!catalog) return;
  const term=normalize(query.value.trim());
  const filtered=catalog.filter(({title,genre})=>normalize(title+' '+genre).includes(term));
  movies.replaceChildren(...filtered.map(({title,genre,release_year})=>{
    const row=document.createElement('li');
    const name=document.createElement('strong');
    const details=document.createElement('span');
    name.textContent=title; details.textContent=genre+' · '+release_year;
    row.append(name,details); return row;
  }));
  status.textContent=filtered.length===0?'No hay películas que coincidan.':filtered.length===1?'1 película':filtered.length+' películas';
}
async function load() {
  catalog=null;
  movies.replaceChildren();
  status.textContent='Cargando el catálogo…';
  retry.hidden=true;
  try {
    const res=await fetch(config.url+'/rest/v1/practice_movies?select=title,genre,release_year&order=title.asc&limit=100',{headers:{apikey:config.key},cache:'no-store',signal:AbortSignal.timeout(9000)});
    if (!res.ok) throw new Error('No se pudo leer el catálogo');
    const payload=await res.json();
    if (!Array.isArray(payload)) throw new Error('Respuesta inválida');
    catalog=payload;
    render();
  } catch { status.textContent='No pudimos cargar el catálogo. Intenta otra vez.'; retry.hidden=false; }
}
query.addEventListener('input',render);
retry.addEventListener('click',load);
load();
