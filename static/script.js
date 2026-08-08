const YEAR = 2026;
const MESES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

// key format: "M-D" (month 0-11, day)
const EVENTOS = {
  "0-1":  { title:"Bienvenida al año escolar", time:"09:00 AM", location:"Patio central", desc:"Acto de bienvenida para todos los cursos e inicio oficial de clases." },
  "0-30": { title:"Reunión de apoderados", time:"18:30 PM", location:"Gimnasio", desc:"Presentación del equipo directivo y del calendario del año." },
  "1-14": { title:"Convivencia de inicio de año", time:"11:00 AM", location:"Patio techado", desc:"Actividad recreativa para fomentar la integración entre cursos." },
  "1-27": { title:"Feriado: Día de la Fundación", time:"Todo el día", location:"—", desc:"No hay clases. Feriado regional." },
  "2-20": { title:"Salida pedagógica: Museo de Historia Natural", time:"08:30 AM", location:"Museo de Historia Natural", desc:"Visita guiada para 5° y 6° básico como parte de la unidad de Ciencias." },
  "3-1":  { title:"Feriado: Viernes Santo", time:"Todo el día", location:"—", desc:"No hay clases. Feriado religioso." },
  "3-17": { title:"Aniversario del colegio", time:"10:00 AM", location:"Gimnasio", desc:"Celebración de los 45 años del colegio con presentaciones artísticas y deportivas." },
  "4-1":  { title:"Feriado: Día del Trabajador", time:"Todo el día", location:"—", desc:"No hay clases." },
  "4-21": { title:"Feriado: Glorias Navales", time:"Todo el día", location:"—", desc:"No hay clases. Acto cívico opcional en la mañana." },
  "5-12": { title:"Salida pedagógica: Planetario", time:"09:00 AM", location:"Planetario Municipal", desc:"Visita para 3° y 4° medio en el marco de la unidad de Astronomía." },
  "5-21": { title:"Feriado: Año Nuevo Indígena", time:"Todo el día", location:"—", desc:"No hay clases." },
  "6-16": { title:"Feriado: Virgen del Carmen", time:"Todo el día", location:"—", desc:"No hay clases." },
  "6-24": { title:"Convivencia de invierno", time:"12:00 PM", location:"Patio central", desc:"Once compartida y juegos por curso antes de las vacaciones de invierno." },
  "7-15": { title:"Feriado: Asunción de la Virgen", time:"Todo el día", location:"—", desc:"No hay clases." },
  "7-28": { title:"Semana de la Ciencia", time:"Todo el día", location:"Laboratorios", desc:"Exposición de proyectos científicos elaborados por los estudiantes." },
  "8-18": { title:"Fiestas Patrias", time:"10:00 AM", location:"Multicancha", desc:"Fondas escolares, bailes típicos, cueca y gastronomía tradicional chilena." },
  "8-19": { title:"Feriado: Glorias del Ejército", time:"Todo el día", location:"—", desc:"No hay clases." },
  "9-12": { title:"Feriado: Encuentro de Dos Mundos", time:"Todo el día", location:"—", desc:"No hay clases." },
  "9-30": { title:"Salida pedagógica: Reserva Nacional", time:"08:00 AM", location:"Reserva Nacional", desc:"Actividad de educación ambiental para todos los cursos de enseñanza básica." },
  "10-1": { title:"Feriado: Día de Todos los Santos", time:"Todo el día", location:"—", desc:"No hay clases." },
  "10-14":{ title:"Feria de las Ciencias y las Artes", time:"09:30 AM", location:"Gimnasio", desc:"Muestra abierta a la comunidad con trabajos de todos los niveles." },
  "11-8": { title:"Feriado: Inmaculada Concepción", time:"Todo el día", location:"—", desc:"No hay clases." },
  "11-18":{ title:"Licenciatura de 4° medio", time:"19:00 PM", location:"Gimnasio", desc:"Ceremonia de graduación de los estudiantes egresados." },
  "11-20":{ title:"Última convivencia del año", time:"11:00 AM", location:"Patio central", desc:"Cierre del año escolar con actividades recreativas y entrega de reconocimientos." }
};

let currentMonth = 2; // marzo (index 2), inicio típico del año escolar
let currentYear = YEAR;
let selectedKey = null;

const daysGrid = document.getElementById('daysGrid');
const calTitle = document.getElementById('calTitle');
const detailsDate = document.getElementById('detailsDate');
const detailsBody = document.getElementById('detailsBody');
const searchInput = document.getElementById('searchInput');

function renderCalendar(month, year, highlightKey){
  calTitle.textContent = `${MESES[month]} ${year}`;
  daysGrid.innerHTML = '';

  const firstDay = new Date(year, month, 1);
  // JS getDay: 0=Sun..6=Sat. Queremos Lunes primero: 0=Lun..6=Dom
  let startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const today = new Date();
  const isCurrentMonthReal = today.getFullYear() === year && today.getMonth() === month;

  for(let i=0; i<startOffset; i++){
    const empty = document.createElement('div');
    empty.className = 'day-cell empty';
    daysGrid.appendChild(empty);
  }

  for(let d=1; d<=daysInMonth; d++){
    const key = `${month}-${d}`;
    const cell = document.createElement('div');
    cell.className = 'day-cell';
    cell.dataset.key = key;

    const numEl = document.createElement('div');
    numEl.className = 'day-num';
    numEl.textContent = d;
    cell.appendChild(numEl);

    const ev = EVENTOS[key];
    if(ev){
      cell.classList.add('has-event');
      const chip = document.createElement('div');
      chip.className = 'event-chip';
      chip.textContent = ev.title.length > 22 ? ev.title.slice(0,20)+'…' : ev.title;
      cell.appendChild(chip);
    }

    if(isCurrentMonthReal && today.getDate() === d){
      cell.classList.add('is-today');
    }

    if(highlightKey && key === highlightKey){
      cell.classList.add('selected');
    }

    cell.addEventListener('click', () => selectDate(month, year, d));
    daysGrid.appendChild(cell);
  }
}

function selectDate(month, year, day){
  const key = `${month}-${day}`;
  selectedKey = key;
  renderCalendar(month, year, key);
  showDetails(month, year, day);
}

function showDetails(month, year, day){
  detailsDate.textContent = `${day} de ${MESES[month]} de ${year}`;
  const ev = EVENTOS[`${month}-${day}`];
  if(ev){
    detailsBody.innerHTML = `
      <div class="event-title">🎉 ${ev.title}</div>
      <div class="details-row"><span>🕐</span><span>${ev.time}</span></div>
      <div class="details-row"><span>📍</span><span>${ev.location}</span></div>
      <div class="details-row"><span>📝</span><span>${ev.desc}</span></div>
    `;
  } else {
    detailsBody.innerHTML = `<div class="details-empty">No hay detalles sobre esta fecha.</div>`;
  }
}

function resetDetails(){
  detailsDate.textContent = 'Selecciona un día';
  detailsBody.innerHTML = `<div class="details-placeholder">Haz clic en una fecha del calendario o búscala arriba para ver los detalles aquí.</div>`;
  selectedKey = null;
}

// ---- Búsqueda ----
const MES_ALIASES = {
  "enero":0,"febrero":1,"marzo":2,"abril":3,"mayo":4,"junio":5,
  "julio":6,"agosto":7,"septiembre":8,"setiembre":8,"octubre":9,"noviembre":10,"diciembre":11
};

function normalize(str){
  return str.toLowerCase().trim()
    .normalize('NFD').replace(/[\u0300-\u036f]/g,''); // quita tildes
}

function tryParseDate(query){
  // formatos: "18/09", "18-09", "18/09/2026", "18 de septiembre", "18 septiembre"
  let m = query.match(/^(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?$/);
  if(m){
    const day = parseInt(m[1],10);
    const month = parseInt(m[2],10) - 1;
    if(month>=0 && month<=11 && day>=1 && day<=31) return {day, month};
  }
  m = query.match(/^(\d{1,2})\s+(?:de\s+)?([a-z]+)/);
  if(m){
    const day = parseInt(m[1],10);
    const monthName = m[2];
    if(MES_ALIASES.hasOwnProperty(monthName)){
      return {day, month: MES_ALIASES[monthName]};
    }
  }
  return null;
}

function runSearch(){
  const raw = searchInput.value;
  const q = normalize(raw);
  if(!q){ return; }

  // 1) ¿Es una fecha específica?
  const parsed = tryParseDate(q);
  if(parsed){
    currentMonth = parsed.month;
    currentYear = YEAR;
    selectDate(currentMonth, currentYear, parsed.day);
    return;
  }

  // 2) ¿Es solo un nombre de mes?
  if(MES_ALIASES.hasOwnProperty(q)){
    currentMonth = MES_ALIASES[q];
    currentYear = YEAR;
    renderCalendar(currentMonth, currentYear, selectedKey);
    resetDetails();
    detailsDate.textContent = MESES[currentMonth] + ' ' + YEAR;
    detailsBody.innerHTML = `<div class="details-placeholder">Mostrando ${MESES[currentMonth]}. Haz clic en una fecha marcada en rojo para ver sus detalles.</div>`;
    return;
  }

  // 3) Búsqueda por palabra clave dentro de los eventos
  const matchKey = Object.keys(EVENTOS).find(key => {
    const ev = EVENTOS[key];
    return normalize(ev.title).includes(q) || normalize(ev.desc).includes(q);
  });

  if(matchKey){
    const [month, day] = matchKey.split('-').map(Number);
    currentMonth = month;
    currentYear = YEAR;
    selectDate(currentMonth, currentYear, day);
    return;
  }

  // 4) Nada encontrado
  resetDetails();
  detailsDate.textContent = 'Sin resultados';
  detailsBody.innerHTML = `<div class="details-empty">No hay detalles sobre esta fecha.</div>`;
}

document.getElementById('goBtn').addEventListener('click', runSearch);
searchInput.addEventListener('keydown', e => { if(e.key === 'Enter') runSearch(); });
document.getElementById('clearBtn').addEventListener('click', () => {
  searchInput.value = '';
  resetDetails();
  renderCalendar(currentMonth, currentYear);
});
document.getElementById('closeBtn').addEventListener('click', resetDetails);

document.getElementById('prevBtn').addEventListener('click', () => {
  currentMonth--;
  if(currentMonth < 0){ currentMonth = 11; currentYear--; }
  renderCalendar(currentMonth, currentYear);
  resetDetails();
});
document.getElementById('nextBtn').addEventListener('click', () => {
  currentMonth++;
  if(currentMonth > 11){ currentMonth = 0; currentYear++; }
  renderCalendar(currentMonth, currentYear);
  resetDetails();
});

renderCalendar(currentMonth, currentYear);