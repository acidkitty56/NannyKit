'use strict';

/* ══════════════════════════════════════════
   CONSTANTS
══════════════════════════════════════════ */
const NK_CODE_KEY    = 'nk_code';
const NK_PROJECT_KEY = 'nk_project';
const NK_THEME_KEY   = 'nk_theme';

const SECTION_TITLES = [
  'Our Family',
  'The Children',
  'Daily Schedule',
  'Meals & Nutrition',
  'House Rules',
  'Health & Medical',
  'Emergency Contacts',
  'House & Practical',
];

// Section icons (SVG paths, 20×20 viewBox)
const SECTION_ICONS = [
  // 1 - House
  `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 8.5L10 2.5L17.5 8.5V17.5H13V12.5H7V17.5H2.5V8.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  // 2 - Star pair (children)
  `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 2l1.2 2.5H11L9 6.1l.8 2.4L7 7.1 4.2 8.5 5 6.1 3 4.5h2.8z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M14 9l.9 1.9H17l-1.5 1.2.6 1.8-2-1.1-2 1.1.6-1.8L11 10.9h2.1z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  // 3 - Clock/sun (schedule)
  `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="11" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M10 8v3l2 1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M10 2v1.5M16 4.5l-1 1M18 10h-1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  // 4 - Apple (meals)
  `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 5C7 5 4.5 7.5 4.5 11S6.5 17 10 17s5.5-2.5 5.5-6S13 5 10 5z" stroke="currentColor" stroke-width="1.5"/><path d="M10 5C10 5 10 3 12 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  // 5 - Shield (house rules)
  `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 2.5L3.5 5.5V11C3.5 14.5 6.5 17.5 10 18.5c3.5-1 6.5-4 6.5-7.5V5.5L10 2.5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  // 6 - Heart + cross (health)
  `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 16S3 12 3 7.5A3.5 3.5 0 0 1 9.5 6L10 7l.5-1A3.5 3.5 0 0 1 17 7.5C17 12 10 16 10 16z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  // 7 - Phone (emergency)
  `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 3h4l1.5 4-2 1.5c.9 2 2.5 3.6 4.5 4.5L13.5 11l4 1.5V17a1 1 0 0 1-1 1C6 18 2 10.5 2 4a1 1 0 0 1 1-1z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  // 8 - Key (practical)
  `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="8" r="4" stroke="currentColor" stroke-width="1.5"/><path d="M10.5 10.5L17 17M14 14l1.5 1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
];

/* ══════════════════════════════════════════
   THEMES
══════════════════════════════════════════ */
const THEMES = {
  // Navy — Space Grotesk — modern, geometric, professional
  navy: {
    name: 'Navy',
    coverBg: '#1e3a5f', coverText: '#ffffff', coverAccent: '#93c5fd',
    accent: '#1d4ed8', accentLight: '#dbeafe', accentDark: '#1e3a8a',
    headerBg: '#1e3a5f', headerText: '#ffffff',
    bodyFont: "'Space Grotesk', sans-serif", headingFont: "'Space Grotesk', sans-serif",
    fontImport: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap',
  },
  // Sage — Nunito — warm, rounded, nature-inspired
  sage: {
    name: 'Sage',
    coverBg: '#14532d', coverText: '#f0fdf4', coverAccent: '#86efac',
    accent: '#16a34a', accentLight: '#dcfce7', accentDark: '#14532d',
    headerBg: '#14532d', headerText: '#f0fdf4',
    bodyFont: "'Nunito', sans-serif", headingFont: "'Nunito', sans-serif",
    fontImport: 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap',
  },
  // Sunrise — Outfit — bright, clean, modern
  sunrise: {
    name: 'Sunrise',
    coverBg: '#7c2d12', coverText: '#fff7ed', coverAccent: '#fdba74',
    accent: '#ea580c', accentLight: '#ffedd5', accentDark: '#7c2d12',
    headerBg: '#7c2d12', headerText: '#fff7ed',
    bodyFont: "'Outfit', sans-serif", headingFont: "'Outfit', sans-serif",
    fontImport: 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap',
  },
  // Lavender (Girl) — Playfair Display headings + Lato body — elegant, soft, feminine
  lavender: {
    name: 'Bloom',
    coverBg: '#831843', coverText: '#fdf2f8', coverAccent: '#f9a8d4',
    accent: '#db2777', accentLight: '#fce7f3', accentDark: '#9d174d',
    headerBg: '#9d174d', headerText: '#fdf2f8',
    bodyFont: "'Lato', sans-serif", headingFont: "'Playfair Display', serif",
    fontImport: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lato:wght@400;700&display=swap',
  },
  // Sky (Boy) — Fredoka headings + Nunito body — playful, bold, fun
  sky: {
    name: 'Ocean',
    coverBg: '#1e3a8a', coverText: '#eff6ff', coverAccent: '#93c5fd',
    accent: '#2563eb', accentLight: '#dbeafe', accentDark: '#1d4ed8',
    headerBg: '#1d4ed8', headerText: '#eff6ff',
    bodyFont: "'Nunito', sans-serif", headingFont: "'Fredoka', sans-serif",
    fontImport: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700&display=swap',
  },
  // Slate — Merriweather headings + Source Sans 3 body — editorial, sophisticated
  slate: {
    name: 'Slate',
    coverBg: '#1e293b', coverText: '#f8fafc', coverAccent: '#94a3b8',
    accent: '#475569', accentLight: '#f1f5f9', accentDark: '#1e293b',
    headerBg: '#334155', headerText: '#f8fafc',
    bodyFont: "'Source Sans 3', sans-serif", headingFont: "'Merriweather', serif",
    fontImport: 'https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Source+Sans+3:wght@400;600&display=swap',
  },
  // Honey — Quicksand — warm, rounded, nurturing — designed for childcare guides
  honey: {
    name: 'Honey',
    coverBg: '#78350f', coverText: '#fffbeb', coverAccent: '#fcd34d',
    accent: '#d97706', accentLight: '#fef3c7', accentDark: '#92400e',
    headerBg: '#92400e', headerText: '#fffbeb',
    bodyFont: "'Quicksand', sans-serif", headingFont: "'Quicksand', sans-serif",
    fontImport: 'https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&display=swap',
  },
};

/* ══════════════════════════════════════════
   DEFAULT STATE
══════════════════════════════════════════ */
function defaultData() {
  return {
    theme: 'navy',
    // Section 1 — Our Family
    familySurname: '',
    homeAddress: '',
    parent1Name: '', parent1Phone: '', parent1Work: '',
    parent2Name: '', parent2Phone: '', parent2Work: '',
    homeLandline: '',
    // Section 2 — The Children
    children: [
      { name: '', dob: '', school: '', teacher: '', schoolHours: '', allergies: '', personality: '', comforter: '' },
    ],
    // Section 3 — Daily Schedule
    morningRoutine: '',
    schoolDropoff: '',
    afterSchoolRoutine: '',
    activities: [
      { day: '', activity: '', time: '', location: '' },
    ],
    bedtimeRoutine: '',
    weekendNotes: '',
    // Section 4 — Meals & Nutrition
    mealAllergies: '',
    breakfastOptions: '',
    lunchIdeas: '',
    dinnerIdeas: '',
    snackRules: '',
    foodsToAvoid: '',
    favouriteMeals: '',
    // Section 5 — House Rules
    allowedRooms: '',
    offLimitsAreas: '',
    screenTimeAllowed: true,
    screenTimeRules: '',
    outdoorRules: '',
    playdateRules: '',
    disciplineApproach: '',
    otherHouseRules: '',
    // Section 6 — Health & Medical
    gpName: '', gpPhone: '', gpAddress: '',
    hospitalName: '', hospitalPhone: '',
    dentistName: '', dentistPhone: '',
    medications: [
      { child: '', medication: '', dose: '', frequency: '' },
    ],
    firstAidLocation: '',
    medicalNotes: '',
    // Section 7 — Emergency Contacts
    emergencyContact1Name: '', emergencyContact1Rel: '', emergencyContact1Phone: '',
    emergencyContact2Name: '', emergencyContact2Rel: '', emergencyContact2Phone: '',
    neighbourName: '', neighbourPhone: '',
    otherContactName: '', otherContactRel: '', otherContactPhone: '',
    emergencyProcedure: 'Call 999 (or local emergency number) immediately for any life-threatening situation. Then contact the parents. Do not leave the children alone.',
    // Section 8 — House & Practical
    wifiName: '', wifiPassword: '',
    alarmCode: '',
    keyDetails: '',
    parkingInfo: '',
    carDetails: '',
    petsName: '', petsCare: '',
    binDay: '',
    laundryNotes: '',
    otherPractical: '',
  };
}

/* ══════════════════════════════════════════
   STATE
══════════════════════════════════════════ */
let state = loadProject();
let currentSection = 0;

function saveProject() { localStorage.setItem(NK_PROJECT_KEY, JSON.stringify(state)); }
function loadProject() {
  try {
    const raw = localStorage.getItem(NK_PROJECT_KEY);
    if (raw) return { ...defaultData(), ...JSON.parse(raw) };
  } catch (e) {}
  return defaultData();
}

/* ══════════════════════════════════════════
   UTILITIES
══════════════════════════════════════════ */
function htmlEnc(s) {
  return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function nl2br(s) { return htmlEnc(s).replace(/\n/g, '<br>'); }

function countFilledSections() {
  const checks = [
    state.familySurname || state.parent1Name,
    state.children.some(c => c.name),
    state.morningRoutine || state.bedtimeRoutine,
    state.breakfastOptions || state.mealAllergies,
    state.allowedRooms || state.disciplineApproach,
    state.gpName || state.gpPhone,
    state.emergencyContact1Name || state.emergencyContact1Phone,
    state.wifiName || state.keyDetails,
  ];
  return checks.filter(Boolean).length;
}

/* ══════════════════════════════════════════
   GATE
══════════════════════════════════════════ */
function initGate() {
  const saved = localStorage.getItem(NK_CODE_KEY);
  if (saved && VALID_CODES.includes(saved.toUpperCase())) { showApp(); return; }

  const input  = document.getElementById('code-input');
  const btn    = document.getElementById('unlock-btn');
  const errEl  = document.getElementById('gate-error');

  btn.addEventListener('click', tryCode);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') tryCode(); });

  function tryCode() {
    const val = input.value.trim().toUpperCase();
    if (VALID_CODES.includes(val)) {
      localStorage.setItem(NK_CODE_KEY, val);
      errEl.textContent = '';
      showApp();
    } else {
      input.classList.add('error');
      errEl.textContent = 'Invalid code. Please check your order confirmation.';
      setTimeout(() => input.classList.remove('error'), 1200);
    }
  }
}

function showApp() {
  document.getElementById('gate').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  buildProgressStrip();
  buildAccordion();
  applyTheme(state.theme || 'navy');
  openSection(0);
  bindTopbar();
}

/* ══════════════════════════════════════════
   PROGRESS STRIP
══════════════════════════════════════════ */
function buildProgressStrip() {
  const strip = document.getElementById('progress-strip');
  strip.innerHTML = Array.from({ length: 8 }, (_, i) =>
    `<div class="progress-pip" id="pip-${i}"></div>`
  ).join('');
}

function updateProgress() {
  const filled = countFilledSections();
  document.querySelectorAll('.progress-pip').forEach((pip, i) => {
    pip.classList.remove('filled', 'active');
    if (i < filled) pip.classList.add('filled');
    else if (i === currentSection) pip.classList.add('active');
  });
  document.getElementById('topbar-progress').textContent =
    `${filled} of 8 sections filled`;
  updateFamilyName();
}

function updateFamilyName() {
  const el = document.getElementById('topbar-family');
  const surname = state.familySurname.trim();
  el.textContent = surname ? `The ${surname} Family` : '';
}

/* ══════════════════════════════════════════
   ACCORDION
══════════════════════════════════════════ */
function buildAccordion() {
  const acc = document.getElementById('accordion');
  acc.innerHTML = SECTION_TITLES.map((title, i) => `
    <div class="acc-section" id="acc-${i}">
      <button class="acc-header" data-idx="${i}">
        <div class="acc-left">
          <div class="acc-badge">${SECTION_ICONS[i]}</div>
          <div>
            <span class="acc-num">0${i + 1}</span>
            <span class="acc-title">${title}</span>
          </div>
        </div>
        <div class="acc-right">
          <span class="acc-done-badge">✓ Filled</span>
          <svg class="acc-chevron" viewBox="0 0 20 20" fill="none">
            <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </button>
      <div class="acc-body" id="body-${i}">
        ${buildSectionBody(i)}
      </div>
    </div>
  `).join('');

  // Header click
  acc.querySelectorAll('.acc-header').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx);
      if (currentSection === idx) closeSection(idx);
      else openSection(idx);
    });
  });

  bindAllFields();
}

function openSection(idx) {
  // Close current
  const prev = document.getElementById(`acc-${currentSection}`);
  if (prev) prev.classList.remove('open');
  currentSection = idx;
  const el = document.getElementById(`acc-${idx}`);
  if (el) {
    el.classList.add('open');
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  updateProgress();
}

function closeSection(idx) {
  document.getElementById(`acc-${idx}`)?.classList.remove('open');
  currentSection = -1;
}

/* ══════════════════════════════════════════
   SECTION BODIES
══════════════════════════════════════════ */
function buildSectionBody(idx) {
  switch (idx) {
    case 0: return buildSection1();
    case 1: return buildSection2();
    case 2: return buildSection3();
    case 3: return buildSection4();
    case 4: return buildSection5();
    case 5: return buildSection6();
    case 6: return buildSection7();
    case 7: return buildSection8();
    default: return '';
  }
}

function navButtons(idx) {
  const isLast = idx === 7;
  return `
    <div class="acc-nav">
      <button class="btn-prev${idx === 0 ? ' invisible' : ''}" data-nav-prev="${idx}">← Previous</button>
      <button class="btn-next-acc" data-nav-next="${idx}">${isLast ? 'Generate PDF ✓' : 'Next →'}</button>
    </div>`;
}

function f(label, id, placeholder = '', val = '', type = 'text') {
  return `<div class="field">
    <label class="field__label">${label}</label>
    <input class="field__input" id="${id}" type="${type}" placeholder="${placeholder}" value="${htmlEnc(val)}">
  </div>`;
}
function ft(label, id, placeholder = '', val = '', rows = 3) {
  return `<div class="field">
    <label class="field__label">${label}</label>
    <textarea class="field__textarea" id="${id}" rows="${rows}" placeholder="${placeholder}">${htmlEnc(val)}</textarea>
  </div>`;
}

function buildSection1() {
  return `
  <div class="form-section-label">Family</div>
  <div class="field-row">
    ${f('Family Surname', 's1-surname', 'e.g. Johnson', state.familySurname)}
    ${f('Home Address', 's1-address', '123 Oak Street, London', state.homeAddress)}
  </div>

  <div class="form-section-label">Parent / Guardian 1</div>
  <div class="field-row-3">
    ${f('Full Name', 's1-p1name', 'Sarah Johnson', state.parent1Name)}
    ${f('Mobile Phone', 's1-p1phone', '+44 7700 000 000', state.parent1Phone, 'tel')}
    ${f('Work / Availability', 's1-p1work', 'Office 9–5, reachable by phone', state.parent1Work)}
  </div>

  <div class="form-section-label">Parent / Guardian 2</div>
  <div class="field-row-3">
    ${f('Full Name', 's1-p2name', 'Tom Johnson', state.parent2Name)}
    ${f('Mobile Phone', 's1-p2phone', '+44 7700 000 001', state.parent2Phone, 'tel')}
    ${f('Work / Availability', 's1-p2work', 'Flexible, mostly remote', state.parent2Work)}
  </div>

  <div class="form-section-label">Other</div>
  <div class="field-row">
    ${f('Home Landline (optional)', 's1-landline', '+44 20 7000 0000', state.homeLandline, 'tel')}
    <div class="field"></div>
  </div>
  ${navButtons(0)}`;
}

function buildSection2() {
  const childCards = (state.children || []).map((c, i) => buildChildCard(c, i)).join('');
  return `
  <div class="child-cards" id="child-cards">${childCards}</div>
  <button class="btn-add" id="btn-add-child">+ Add Another Child</button>
  ${navButtons(1)}`;
}

function buildChildCard(c, i) {
  return `
  <div class="child-card" data-child="${i}">
    <div class="child-card__header">
      <span class="child-card__title">
        <svg viewBox="0 0 20 20" fill="none"><path d="M10 2l2.4 5h5.3l-4.3 3.1 1.7 5.1L10 12.3l-5.1 2.9 1.7-5.1L2.3 7h5.3z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>
        Child ${i + 1}${c.name ? ` — ${htmlEnc(c.name)}` : ''}
      </span>
      ${(state.children.length > 1)
        ? `<button class="child-card__remove" data-remove-child="${i}" title="Remove">×</button>`
        : ''}
    </div>
    <div class="field-row">
      ${f('Name', `c${i}-name`, 'Emma', c.name)}
      ${f('Date of Birth / Age', `c${i}-dob`, '12 Mar 2018 / 7 years', c.dob)}
    </div>
    <div class="field-row-3">
      ${f('School / Nursery', `c${i}-school`, 'St. Mary\'s Primary', c.school)}
      ${f('Class / Teacher', `c${i}-teacher`, 'Year 2, Mrs. Smith', c.teacher)}
      ${f('School Hours', `c${i}-hours`, '8:45am – 3:15pm', c.schoolHours)}
    </div>
    <div class="field-row">
      ${f('Allergies / Dietary', `c${i}-allergies`, 'Nut allergy — carry EpiPen', c.allergies)}
      ${f('Favourite Toy / Comforter', `c${i}-comforter`, 'Blue bunny, must have at bedtime', c.comforter)}
    </div>
    <div class="field-row">
      ${ft('Personality & Notes', `c${i}-personality`, 'Loves drawing, shy at first, needs quiet time before bed...', c.personality, 2)}
      <div class="field"></div>
    </div>
  </div>`;
}

function buildSection3() {
  const actRows = (state.activities || []).map((a, i) => `
    <div class="repeater__row repeater__row-3" data-act-row="${i}">
      ${f('Day', `act${i}-day`, 'Monday', a.day)}
      ${f('Activity', `act${i}-activity`, 'Swimming', a.activity)}
      ${f('Time', `act${i}-time`, '4:00pm', a.time)}
      ${f('Location', `act${i}-location`, 'Leisure Centre', a.location)}
      <button class="repeater__remove" data-remove-act="${i}" title="Remove">×</button>
    </div>`).join('');
  return `
  <div class="form-section-label">Morning</div>
  ${ft('Morning Routine', 's3-morning', '7:00am wake up, breakfast, dress, bags packed by 8:30am...', state.morningRoutine)}
  <div class="field-row">
    ${f('School Drop-off Time & Details', 's3-dropoff', '8:45am, gate on Oak Street', state.schoolDropoff)}
    ${f('After-School Pickup', 's3-pickup', '3:15pm from main entrance', '')}
  </div>

  <div class="form-section-label">After School</div>
  ${ft('After-School Routine', 's3-afterschool', 'Snack, homework, outdoor play, screen time if homework done...', state.afterSchoolRoutine)}

  <div class="form-section-label">Activities & Clubs</div>
  <div class="repeater" id="act-repeater">${actRows}</div>
  <button class="btn-add" id="btn-add-act">+ Add Activity</button>

  <div class="form-section-label">Evening & Bedtime</div>
  ${ft('Bedtime Routine', 's3-bedtime', '7:00pm bath, 7:30pm story, 8:00pm lights out...', state.bedtimeRoutine)}
  ${ft('Weekend / Holiday Notes', 's3-weekend', 'More flexible — outdoor trips encouraged, screens after 2pm only', state.weekendNotes, 2)}
  ${navButtons(2)}`;
}

function buildSection4() {
  return `
  <div class="form-section-label">Allergies & Restrictions</div>
  ${ft('Allergies & Intolerances', 's4-allergies', 'Emma: severe nut allergy. Oliver: lactose intolerant...', state.mealAllergies)}

  <div class="form-section-label">Meal Ideas</div>
  <div class="field-row">
    ${ft('Breakfast Options', 's4-breakfast', 'Porridge, toast with butter, cereal (no sugar types)...', state.breakfastOptions, 2)}
    ${ft('Lunch Ideas', 's4-lunch', 'Sandwiches (ham/cheese), soup, pasta salad...', state.lunchIdeas, 2)}
  </div>
  <div class="field-row">
    ${ft('Dinner Ideas', 's4-dinner', 'Pasta bolognese, fish fingers, chicken & veg...', state.dinnerIdeas, 2)}
    ${ft('Snack Rules', 's4-snacks', 'One snack after school — fruit or crackers, not biscuits...', state.snackRules, 2)}
  </div>
  ${ft('Foods to Avoid', 's4-avoid', 'No nuts, no fizzy drinks, no sweets before meals...', state.foodsToAvoid, 2)}
  ${ft('Favourite Meals', 's4-favourites', 'Emma loves pasta, Oliver loves jacket potato...', state.favouriteMeals, 2)}
  ${navButtons(3)}`;
}

function buildSection5() {
  return `
  <div class="form-section-label">Access & Space</div>
  <div class="field-row">
    ${ft('Rooms Nanny Can Use', 's5-allowed', 'Kitchen, living room, children\'s bedrooms, bathroom on first floor...', state.allowedRooms, 2)}
    ${ft('Areas Off-Limits', 's5-offlimits', 'Home office, master bedroom, garage...', state.offLimitsAreas, 2)}
  </div>

  <div class="form-section-label">Screen Time</div>
  <div class="toggle-row">
    <div>
      <div class="toggle-row__label">Screen time is allowed</div>
      <div class="toggle-row__sub">TV, tablet, games</div>
    </div>
    <button class="toggle${state.screenTimeAllowed ? ' on' : ''}" id="tog-screen" data-field="screenTimeAllowed"></button>
  </div>
  ${ft('Screen Time Rules', 's5-screen', 'Max 1 hour per day after homework. No screens during meals...', state.screenTimeRules, 2)}

  <div class="form-section-label">Rules & Expectations</div>
  ${ft('Outdoor & Play Rules', 's5-outdoor', 'Garden is fine unsupervised. Parks need supervision. Always sunscreen in summer...', state.outdoorRules, 2)}
  ${ft('Playdates & Visitors', 's5-playdates', 'Friends welcome with advance notice. No more than 2 at a time...', state.playdateRules, 2)}
  ${ft('Discipline Approach', 's5-discipline', 'We use gentle reminders and time-outs. No shouting. Consistent with school approach...', state.disciplineApproach, 2)}
  ${ft('Other House Rules', 's5-other', 'Shoes off at the door. Hands washed before eating...', state.otherHouseRules, 2)}
  ${navButtons(4)}`;
}

function buildSection6() {
  const medRows = (state.medications || []).map((m, i) => `
    <div class="repeater__row repeater__row-3" data-med-row="${i}">
      ${f('Child', `med${i}-child`, 'Emma', m.child)}
      ${f('Medication', `med${i}-med`, 'EpiPen', m.medication)}
      ${f('Dose', `med${i}-dose`, '0.3mg', m.dose)}
      ${f('When / Frequency', `med${i}-freq`, 'Only if allergic reaction', m.frequency)}
      <button class="repeater__remove" data-remove-med="${i}" title="Remove">×</button>
    </div>`).join('');
  return `
  <div class="form-section-label">GP / Doctor</div>
  <div class="field-row-3">
    ${f('GP / Doctor Name', 's6-gpname', 'Dr. Patel', state.gpName)}
    ${f('Phone', 's6-gpphone', '+44 20 7000 0002', state.gpPhone, 'tel')}
    ${f('Address / Surgery', 's6-gpaddr', '10 Health Lane, London', state.gpAddress)}
  </div>

  <div class="form-section-label">Hospital & Dentist</div>
  <div class="field-row">
    ${f('Nearest Hospital / A&E', 's6-hospital', 'St. Thomas\' Hospital', state.hospitalName)}
    ${f('Hospital Phone', 's6-hospphone', '+44 20 7000 0003', state.hospitalPhone, 'tel')}
  </div>
  <div class="field-row">
    ${f('Dentist Name', 's6-dentist', 'Smile Dental Clinic', state.dentistName)}
    ${f('Dentist Phone', 's6-dentistphone', '+44 20 7000 0004', state.dentistPhone, 'tel')}
  </div>

  <div class="form-section-label">Medications</div>
  <div class="repeater" id="med-repeater">${medRows}</div>
  <button class="btn-add" id="btn-add-med">+ Add Medication</button>

  <div class="form-section-label">Other</div>
  <div class="field-row">
    ${f('First Aid Kit Location', 's6-firstaid', 'Kitchen cupboard above the fridge', state.firstAidLocation)}
    <div class="field"></div>
  </div>
  ${ft('Medical Notes & Conditions', 's6-medicalnotes', 'Emma carries an EpiPen at all times. Location: top of her school bag...', state.medicalNotes)}
  ${navButtons(5)}`;
}

function buildSection7() {
  return `
  <div class="form-section-label">Primary Contact (Parent / Guardian)</div>
  <div class="field-row-3">
    ${f('Name', 's7-c1name', 'Sarah Johnson', state.emergencyContact1Name)}
    ${f('Relationship', 's7-c1rel', 'Mother', state.emergencyContact1Rel)}
    ${f('Phone', 's7-c1phone', '+44 7700 000 000', state.emergencyContact1Phone, 'tel')}
  </div>

  <div class="form-section-label">Secondary Contact</div>
  <div class="field-row-3">
    ${f('Name', 's7-c2name', 'Tom Johnson', state.emergencyContact2Name)}
    ${f('Relationship', 's7-c2rel', 'Father', state.emergencyContact2Rel)}
    ${f('Phone', 's7-c2phone', '+44 7700 000 001', state.emergencyContact2Phone, 'tel')}
  </div>

  <div class="form-section-label">Trusted Local Contact</div>
  <div class="field-row">
    ${f('Neighbour / Trusted Adult Name', 's7-neighbour', 'Mrs. Davies next door', state.neighbourName)}
    ${f('Phone', 's7-neighbourphone', '+44 7700 000 005', state.neighbourPhone, 'tel')}
  </div>
  <div class="field-row-3">
    ${f('Other Contact Name', 's7-othername', 'Grandma Pat', state.otherContactName)}
    ${f('Relationship', 's7-otherrel', 'Grandmother', state.otherContactRel)}
    ${f('Phone', 's7-otherphone', '+44 7700 000 006', state.otherContactPhone, 'tel')}
  </div>

  <div class="form-section-label">Emergency Procedure</div>
  ${ft('What to do in an Emergency', 's7-procedure', '', state.emergencyProcedure)}
  ${navButtons(6)}`;
}

function buildSection8() {
  return `
  <div class="form-section-label">Access</div>
  <div class="field-row">
    ${f('WiFi Network Name', 's8-wifi', 'Johnson_Home_5G', state.wifiName)}
    ${f('WiFi Password', 's8-wifipass', '', state.wifiPassword)}
  </div>
  <div class="field-row">
    ${f('Alarm Code (optional)', 's8-alarm', '1234 — disarm on entry, set on exit', state.alarmCode)}
    ${f('Key Details', 's8-keys', 'Front door key on hook by entrance, spare in plant pot', state.keyDetails)}
  </div>

  <div class="form-section-label">Transport</div>
  <div class="field-row">
    ${f('Parking Information', 's8-parking', 'Free on Oak Street, no permit needed', state.parkingInfo)}
    ${f('Car / Child Seat Details', 's8-car', 'Red Volvo, reg AB12 CDE. Two car seats fitted.', state.carDetails)}
  </div>

  <div class="form-section-label">Household</div>
  <div class="field-row">
    ${f('Pet Name(s)', 's8-petsname', 'Biscuit the cat', state.petsName)}
    ${ft('Pet Care Instructions', 's8-petscare', 'Feed twice a day — bowl in kitchen. Cat flap is unlocked.', state.petsCare, 2)}
  </div>
  <div class="field-row">
    ${f('Bin / Recycling Day', 's8-bins', 'Green bin Monday, recycling Thursday', state.binDay)}
    ${ft('Laundry Notes', 's8-laundry', 'Feel free to use the machine. Uniforms on the 40° quick wash.', state.laundryNotes, 2)}
  </div>
  ${ft('Anything Else', 's8-other', 'Boiler timer is set — do not adjust. Back door sometimes sticks...', state.otherPractical)}
  ${navButtons(7)}`;
}

/* ══════════════════════════════════════════
   FIELD BINDINGS
══════════════════════════════════════════ */
function bindAllFields() {
  const simpleMap = {
    's1-surname': 'familySurname', 's1-address': 'homeAddress',
    's1-p1name': 'parent1Name', 's1-p1phone': 'parent1Phone', 's1-p1work': 'parent1Work',
    's1-p2name': 'parent2Name', 's1-p2phone': 'parent2Phone', 's1-p2work': 'parent2Work',
    's1-landline': 'homeLandline',
    's3-morning': 'morningRoutine', 's3-dropoff': 'schoolDropoff',
    's3-afterschool': 'afterSchoolRoutine', 's3-bedtime': 'bedtimeRoutine', 's3-weekend': 'weekendNotes',
    's4-allergies': 'mealAllergies', 's4-breakfast': 'breakfastOptions',
    's4-lunch': 'lunchIdeas', 's4-dinner': 'dinnerIdeas',
    's4-snacks': 'snackRules', 's4-avoid': 'foodsToAvoid', 's4-favourites': 'favouriteMeals',
    's5-allowed': 'allowedRooms', 's5-offlimits': 'offLimitsAreas',
    's5-screen': 'screenTimeRules', 's5-outdoor': 'outdoorRules',
    's5-playdates': 'playdateRules', 's5-discipline': 'disciplineApproach', 's5-other': 'otherHouseRules',
    's6-gpname': 'gpName', 's6-gpphone': 'gpPhone', 's6-gpaddr': 'gpAddress',
    's6-hospital': 'hospitalName', 's6-hospphone': 'hospitalPhone',
    's6-dentist': 'dentistName', 's6-dentistphone': 'dentistPhone',
    's6-firstaid': 'firstAidLocation', 's6-medicalnotes': 'medicalNotes',
    's7-c1name': 'emergencyContact1Name', 's7-c1rel': 'emergencyContact1Rel', 's7-c1phone': 'emergencyContact1Phone',
    's7-c2name': 'emergencyContact2Name', 's7-c2rel': 'emergencyContact2Rel', 's7-c2phone': 'emergencyContact2Phone',
    's7-neighbour': 'neighbourName', 's7-neighbourphone': 'neighbourPhone',
    's7-othername': 'otherContactName', 's7-otherrel': 'otherContactRel', 's7-otherphone': 'otherContactPhone',
    's7-procedure': 'emergencyProcedure',
    's8-wifi': 'wifiName', 's8-wifipass': 'wifiPassword', 's8-alarm': 'alarmCode',
    's8-keys': 'keyDetails', 's8-parking': 'parkingInfo', 's8-car': 'carDetails',
    's8-petsname': 'petsName', 's8-petscare': 'petsCare',
    's8-bins': 'binDay', 's8-laundry': 'laundryNotes', 's8-other': 'otherPractical',
  };

  Object.entries(simpleMap).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => { state[key] = el.value; saveProject(); updateProgress(); });
  });

  // Toggles
  document.querySelectorAll('.toggle[data-field]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.field;
      state[key] = !state[key];
      btn.classList.toggle('on', state[key]);
      saveProject();
    });
  });

  // Nav buttons
  bindNavButtons();

  // Child cards
  bindChildCards();

  // Activity repeater
  bindActivityRepeater();

  // Medication repeater
  bindMedRepeater();
}

/* ── Nav buttons ── */
function bindNavButtons() {
  document.querySelectorAll('[data-nav-prev]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.navPrev);
      if (idx > 0) openSection(idx - 1);
    });
  });
  document.querySelectorAll('[data-nav-next]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.navNext);
      if (idx < 7) openSection(idx + 1);
      else generatePDF();
    });
  });
}

/* ── Child cards ── */
function bindChildCards() {
  // Per-child field inputs
  (state.children || []).forEach((_, i) => {
    const childFields = ['name','dob','school','teacher','schoolHours','allergies','personality','comforter'];
    childFields.forEach(field => {
      const el = document.getElementById(`c${i}-${field === 'schoolHours' ? 'hours' : field}`);
      if (!el) return;
      el.addEventListener('input', () => {
        state.children[i][field] = el.value;
        // update card title
        const title = document.querySelector(`[data-child="${i}"] .child-card__title`);
        if (title && state.children[i].name) {
          title.innerHTML = title.innerHTML.replace(/Child \d+.*/, `Child ${i + 1} — ${htmlEnc(state.children[i].name)}`);
        }
        saveProject(); updateProgress();
      });
    });
  });

  // Remove buttons
  document.querySelectorAll('[data-remove-child]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.removeChild);
      state.children.splice(idx, 1);
      saveProject();
      rebuildSection(1);
    });
  });

  // Add child
  document.getElementById('btn-add-child')?.addEventListener('click', () => {
    state.children.push({ name: '', dob: '', school: '', teacher: '', schoolHours: '', allergies: '', personality: '', comforter: '' });
    saveProject();
    rebuildSection(1);
  });
}

/* ── Activity repeater ── */
function bindActivityRepeater() {
  const repeater = document.getElementById('act-repeater');
  if (!repeater) return;
  repeater.addEventListener('input', syncActivities);
  repeater.addEventListener('click', e => {
    const btn = e.target.closest('[data-remove-act]');
    if (!btn) return;
    const idx = parseInt(btn.dataset.removeAct);
    state.activities.splice(idx, 1);
    if (!state.activities.length) state.activities.push({ day:'',activity:'',time:'',location:'' });
    saveProject(); rebuildSection(2);
  });
  document.getElementById('btn-add-act')?.addEventListener('click', () => {
    state.activities.push({ day:'',activity:'',time:'',location:'' });
    saveProject(); rebuildSection(2);
  });
}

function syncActivities() {
  const repeater = document.getElementById('act-repeater');
  if (!repeater) return;
  state.activities = [];
  repeater.querySelectorAll('[data-act-row]').forEach(row => {
    state.activities.push({
      day:      row.querySelector(`[id^="act"][id$="-day"]`)?.value || '',
      activity: row.querySelector(`[id^="act"][id$="-activity"]`)?.value || '',
      time:     row.querySelector(`[id^="act"][id$="-time"]`)?.value || '',
      location: row.querySelector(`[id^="act"][id$="-location"]`)?.value || '',
    });
  });
  saveProject();
}

/* ── Medication repeater ── */
function bindMedRepeater() {
  const repeater = document.getElementById('med-repeater');
  if (!repeater) return;
  repeater.addEventListener('input', syncMeds);
  repeater.addEventListener('click', e => {
    const btn = e.target.closest('[data-remove-med]');
    if (!btn) return;
    const idx = parseInt(btn.dataset.removeMed);
    state.medications.splice(idx, 1);
    if (!state.medications.length) state.medications.push({ child:'',medication:'',dose:'',frequency:'' });
    saveProject(); rebuildSection(5);
  });
  document.getElementById('btn-add-med')?.addEventListener('click', () => {
    state.medications.push({ child:'',medication:'',dose:'',frequency:'' });
    saveProject(); rebuildSection(5);
  });
}

function syncMeds() {
  const repeater = document.getElementById('med-repeater');
  if (!repeater) return;
  state.medications = [];
  repeater.querySelectorAll('[data-med-row]').forEach(row => {
    state.medications.push({
      child:      row.querySelector(`[id^="med"][id$="-child"]`)?.value || '',
      medication: row.querySelector(`[id^="med"][id$="-med"]`)?.value || '',
      dose:       row.querySelector(`[id^="med"][id$="-dose"]`)?.value || '',
      frequency:  row.querySelector(`[id^="med"][id$="-freq"]`)?.value || '',
    });
  });
  saveProject();
}

/* ── Rebuild a single section ── */
function rebuildSection(idx) {
  const body = document.getElementById(`body-${idx}`);
  if (!body) return;
  body.innerHTML = buildSectionBody(idx);
  bindAllFields();
}

/* ══════════════════════════════════════════
   THEME
══════════════════════════════════════════ */
function applyTheme(key) {
  state.theme = key;
  saveProject();
  document.querySelectorAll('.theme-btn').forEach(d => d.classList.toggle('active', d.dataset.theme === key));
}

/* ══════════════════════════════════════════
   TOPBAR BINDINGS
══════════════════════════════════════════ */
function bindTopbar() {
  document.getElementById('theme-picker').addEventListener('click', e => {
    const dot = e.target.closest('.theme-btn');
    if (dot) applyTheme(dot.dataset.theme);
  });
  document.getElementById('btn-generate').addEventListener('click', generatePDF);
}

/* ══════════════════════════════════════════
   PDF GENERATION
══════════════════════════════════════════ */
function generatePDF() {
  const t = THEMES[state.theme] || THEMES.navy;
  const win = window.open('', '_blank');
  if (!win) { alert('Please allow pop-ups to generate your PDF.'); return; }

  const familyName = state.familySurname
    ? `The ${state.familySurname} Family`
    : 'Our Family';

  const starSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2l2.4 5h5.3l-4.3 3.1 1.7 5.1L10 12.3l-5.1 2.9 1.7-5.1L2.3 7h5.3z"/></svg>`;

  const css = `
    @import url('${t.fontImport}');
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body { font-family: ${t.bodyFont}; background: #fff; color: #1a2e3b; font-size: 10pt; line-height: 1.55; }
    @page { size: A4; margin: 0; }

    .page {
      width: 210mm;
      min-height: 297mm;
      position: relative;
      overflow: hidden;
      page-break-after: always;
      background: #ffffff;
    }
    .page:last-child { page-break-after: avoid; }

    .page-header {
      background: ${t.headerBg};
      padding: 0 16mm;
      height: 24mm;
      display: flex;
      align-items: center;
      gap: 5mm;
    }
    .header-wave {
      display: block;
      width: 100%;
      height: 6mm;
      margin-top: -0.5pt;
    }
    .footer-wave {
      position: absolute;
      bottom: 10mm;
      left: 0; right: 0;
      width: 100%;
      height: 6mm;
      display: block;
    }
    .page-header__icon {
      width: 12mm; height: 12mm;
      border-radius: 3mm;
      background: rgba(255,255,255,0.15);
      border: 1pt solid rgba(255,255,255,0.2);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }
    .page-header__icon svg { width: 6.5mm; height: 6.5mm; color: ${t.headerText}; }
    .page-header__num {
      font-size: 7.5pt;
      font-weight: 600;
      color: ${t.headerText};
      opacity: 0.65;
      letter-spacing: 0.5px;
      margin-bottom: 1mm;
    }
    .page-header__title {
      font-size: 17pt;
      font-weight: 700;
      color: ${t.headerText};
      font-family: ${t.headingFont};
      letter-spacing: -0.3px;
      line-height: 1.1;
    }

    .page-content { padding: 8mm 16mm 16mm; }

    .page-footer-band {
      position: absolute;
      bottom: 0; left: 0; right: 0;
      height: 10mm;
      background: ${t.headerBg};
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 16mm;
    }
    .page-footer-band__text {
      font-size: 7pt;
      font-weight: 500;
      color: ${t.headerText};
      opacity: 0.65;
      letter-spacing: 0.3px;
    }

    /* Star watermark — larger, centered low, more visible */
    .star-wm {
      position: absolute;
      bottom: 18mm;
      right: 14mm;
      display: flex;
      gap: 3mm;
      align-items: center;
      color: ${t.accent};
      opacity: 0.09;
    }
    .star-wm svg { width: 10mm; height: 10mm; }
    .star-wm svg:nth-child(2) { width: 14mm; height: 14mm; }
    .star-wm svg:nth-child(3) { width: 10mm; height: 10mm; }

    /* PDF fields */
    .pdf-group {
      margin-bottom: 5mm;
    }
    .pdf-group-label {
      font-size: 7pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: ${t.accent};
      margin-bottom: 2.5mm;
      padding-bottom: 1.5mm;
      border-bottom: 0.5pt solid ${t.accentLight};
    }
    .pdf-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3mm 8mm;
      margin-bottom: 3mm;
    }
    .pdf-row-3 { grid-template-columns: 1fr 1fr 1fr; }
    .pdf-field { }
    .pdf-label {
      font-size: 6.5pt;
      font-weight: 600;
      color: #64748b;
      margin-bottom: 1mm;
    }
    .pdf-value {
      font-size: 9.5pt;
      color: #0f172a;
      border-bottom: 0.5pt solid #e2ecf4;
      padding-bottom: 1.5mm;
      min-height: 6.5mm;
      line-height: 1.4;
    }
    .pdf-value--multi {
      border-bottom: none;
      white-space: pre-wrap;
      line-height: 1.55;
    }
    .pdf-value--empty { color: #c4d4e0; font-style: italic; }

    /* Child card on PDF */
    .pdf-child-card {
      border: 0.5pt solid #e2ecf4;
      border-radius: 2.5mm;
      padding: 3mm 4mm;
      margin-bottom: 3mm;
      page-break-inside: avoid;
    }
    .pdf-child-name {
      font-size: 10pt;
      font-weight: 700;
      color: ${t.accent};
      margin-bottom: 2mm;
      display: flex;
      align-items: center;
      gap: 2mm;
    }
    .pdf-child-name svg { width: 4mm; height: 4mm; }

    /* Activity / medication table */
    .pdf-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 9pt;
      margin-bottom: 4mm;
    }
    .pdf-table th {
      background: ${t.accentLight};
      color: ${t.accentDark};
      padding: 1.5mm 3mm;
      text-align: left;
      font-size: 7pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .pdf-table td {
      padding: 2mm 3mm;
      border-bottom: 0.5pt solid #f1f5f9;
    }
    .pdf-table tr:last-child td { border-bottom: none; }

    /* Chip */
    .chip {
      display: inline-block;
      padding: 0.8mm 2.5mm;
      border-radius: 2mm;
      font-size: 8pt;
      font-weight: 600;
    }
    .chip--on  { background: ${t.accentLight}; color: ${t.accentDark}; }
    .chip--off { background: #f8fafc; color: #94a3b8; }

    /* Cover */
    .cover {
      background: ${t.coverBg};
      color: ${t.coverText};
      min-height: 297mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20mm;
      text-align: center;
      position: relative;
    }
    .cover-stars {
      display: flex;
      gap: 3mm;
      margin-bottom: 8mm;
    }
    .cover-star {
      width: 6mm; height: 6mm;
      color: ${t.coverAccent};
      opacity: 0.6;
    }
    .cover-label {
      font-size: 8pt;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: ${t.coverAccent};
      margin-bottom: 5mm;
      font-weight: 600;
    }
    .cover-title {
      font-size: 30pt;
      font-weight: 700;
      font-family: ${t.headingFont};
      letter-spacing: -0.5px;
      line-height: 1.1;
      margin-bottom: 4mm;
    }
    .cover-divider {
      width: 12mm; height: 2.5pt;
      background: ${t.coverAccent};
      border-radius: 2pt;
      margin: 0 auto 6mm;
      opacity: 0.7;
    }
    .cover-children {
      font-size: 11pt;
      color: ${t.coverAccent};
      line-height: 1.8;
      margin-bottom: 10mm;
    }
    .cover-subtitle {
      font-size: 9pt;
      color: ${t.coverAccent};
      opacity: 0.7;
    }
    .cover-bottom {
      position: absolute;
      bottom: 10mm;
      left: 0; right: 0;
      text-align: center;
      font-size: 8pt;
      color: ${t.coverAccent};
      opacity: 0.5;
    }

    /* Back cover */
    .back-cover {
      background: ${t.coverBg};
      color: ${t.coverText};
      min-height: 297mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 20mm;
    }
    .back-cover__title {
      font-size: 20pt;
      font-weight: 700;
      font-family: ${t.headingFont};
      margin-bottom: 5mm;
    }
    .back-cover__sub {
      font-size: 10pt;
      color: ${t.coverAccent};
      max-width: 110mm;
      line-height: 1.6;
      margin-bottom: 10mm;
    }
    .back-cover__stars {
      display: flex;
      gap: 3mm;
    }
    .back-cover__star {
      width: 5mm; height: 5mm;
      color: ${t.coverAccent};
      opacity: 0.4;
    }
  `;

  function pdfVal(val, multiline = false) {
    if (!val || !val.toString().trim()) {
      return `<div class="pdf-value pdf-value--empty">—</div>`;
    }
    if (multiline) return `<div class="pdf-value pdf-value--multi">${nl2br(val)}</div>`;
    return `<div class="pdf-value">${htmlEnc(val)}</div>`;
  }
  function pdfField(label, val, multiline = false) {
    return `<div class="pdf-field"><div class="pdf-label">${label}</div>${pdfVal(val, multiline)}</div>`;
  }
  function pdfGroup(label, content) {
    return `<div class="pdf-group"><div class="pdf-group-label">${label}</div>${content}</div>`;
  }
  function bandPage(secNum, title, iconPath, body) {
    return `<div class="page">
      <div class="page-header">
        <div class="page-header__icon">${iconPath}</div>
        <div>
          <div class="page-header__num">Section ${secNum}</div>
          <div class="page-header__title">${title}</div>
        </div>
      </div>
      <svg class="header-wave" viewBox="0 0 210 6" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,0 L210,0 Q105,6 0,0 Z" fill="${t.headerBg}"/>
      </svg>
      <div class="page-content">
        ${body}
      </div>
      <svg class="footer-wave" viewBox="0 0 210 6" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,6 L210,6 Q105,0 0,6 Z" fill="${t.headerBg}"/>
      </svg>
      <div class="page-footer-band">
        <span class="page-footer-band__text">${htmlEnc(familyName)} — Nanny Information Guide</span>
        <span class="page-footer-band__text">${title}</span>
      </div>
      <div class="star-wm">
        ${starSVG}${starSVG}${starSVG}
      </div>
    </div>`;
  }

  // Cover
  const childrenNames = (state.children || [])
    .filter(c => c.name)
    .map(c => htmlEnc(c.name))
    .join('<br>');

  const coverPage = `<div class="page cover">
    <div class="cover-stars">
      <div class="cover-star">${starSVG}</div>
      <div class="cover-star">${starSVG}</div>
      <div class="cover-star">${starSVG}</div>
    </div>
    <div class="cover-label">Nanny Information Guide</div>
    <div class="cover-title">${htmlEnc(familyName)}</div>
    <div class="cover-divider"></div>
    ${childrenNames ? `<div class="cover-children">${childrenNames}</div>` : ''}
    <div class="cover-subtitle">Prepared with care for our nanny</div>
    <div class="cover-bottom">Confidential — please keep safe</div>
  </div>`;

  // Page 1 — Our Family
  const p1 = bandPage(1, 'Our Family', SECTION_ICONS[0],
    pdfGroup('Family', `<div class="pdf-row">
      ${pdfField('Family Surname', state.familySurname)}
      ${pdfField('Home Address', state.homeAddress)}
    </div>`) +
    pdfGroup('Parent / Guardian 1', `<div class="pdf-row pdf-row-3">
      ${pdfField('Name', state.parent1Name)}
      ${pdfField('Mobile', state.parent1Phone)}
      ${pdfField('Availability', state.parent1Work)}
    </div>`) +
    pdfGroup('Parent / Guardian 2', `<div class="pdf-row pdf-row-3">
      ${pdfField('Name', state.parent2Name)}
      ${pdfField('Mobile', state.parent2Phone)}
      ${pdfField('Availability', state.parent2Work)}
    </div>`) +
    (state.homeLandline ? pdfGroup('Other', `<div class="pdf-row">${pdfField('Home Landline', state.homeLandline)}<div></div></div>`) : '')
  );

  // Page 2 — The Children
  const childCards = (state.children || []).map((c, i) => `
    <div class="pdf-child-card">
      <div class="pdf-child-name">
        <svg viewBox="0 0 20 20" fill="none"><path d="M10 2l2.4 5h5.3l-4.3 3.1 1.7 5.1L10 12.3l-5.1 2.9 1.7-5.1L2.3 7h5.3z" stroke="${t.accent}" stroke-width="1.3" stroke-linejoin="round"/></svg>
        ${c.name ? htmlEnc(c.name) : `Child ${i + 1}`}
      </div>
      <div class="pdf-row pdf-row-3">
        ${pdfField('Date of Birth / Age', c.dob)}
        ${pdfField('School / Nursery', c.school)}
        ${pdfField('Class / Teacher', c.teacher)}
      </div>
      <div class="pdf-row">
        ${pdfField('School Hours', c.schoolHours)}
        ${pdfField('Allergies / Dietary', c.allergies)}
      </div>
      <div class="pdf-row">
        ${pdfField('Favourite Comforter', c.comforter)}
        ${pdfField('Personality & Notes', c.personality, true)}
      </div>
    </div>`).join('');
  const p2 = bandPage(2, 'The Children', SECTION_ICONS[1], childCards);

  // Page 3 — Daily Schedule
  const actRows = (state.activities || []).filter(a => a.activity).map(a =>
    `<tr><td>${htmlEnc(a.day)}</td><td>${htmlEnc(a.activity)}</td><td>${htmlEnc(a.time)}</td><td>${htmlEnc(a.location)}</td></tr>`
  ).join('');
  const p3 = bandPage(3, 'Daily Schedule', SECTION_ICONS[2],
    pdfGroup('Morning', `<div class="pdf-row">
      ${pdfField('Morning Routine', state.morningRoutine, true)}
      ${pdfField('School Drop-off', state.schoolDropoff)}
    </div>`) +
    pdfGroup('After School & Evening', `
      ${pdfField('After-School Routine', state.afterSchoolRoutine, true)}
      <div style="margin-top:3mm;">${pdfField('Bedtime Routine', state.bedtimeRoutine, true)}</div>`) +
    (actRows ? pdfGroup('Activities & Clubs',
      `<table class="pdf-table"><thead><tr><th>Day</th><th>Activity</th><th>Time</th><th>Location</th></tr></thead><tbody>${actRows}</tbody></table>`) : '') +
    (state.weekendNotes ? pdfGroup('Weekend / Holiday', pdfField('', state.weekendNotes, true)) : '')
  );

  // Page 4 — Meals & Nutrition
  const p4 = bandPage(4, 'Meals & Nutrition', SECTION_ICONS[3],
    pdfGroup('Allergies & Restrictions', pdfField('', state.mealAllergies, true)) +
    pdfGroup('Meals', `<div class="pdf-row">
      ${pdfField('Breakfast Options', state.breakfastOptions, true)}
      ${pdfField('Lunch Ideas', state.lunchIdeas, true)}
    </div>
    <div class="pdf-row">
      ${pdfField('Dinner Ideas', state.dinnerIdeas, true)}
      ${pdfField('Snack Rules', state.snackRules, true)}
    </div>`) +
    pdfGroup('Other', `<div class="pdf-row">
      ${pdfField('Foods to Avoid', state.foodsToAvoid, true)}
      ${pdfField('Favourite Meals', state.favouriteMeals, true)}
    </div>`)
  );

  // Page 5 — House Rules
  const p5 = bandPage(5, 'House Rules', SECTION_ICONS[4],
    pdfGroup('Access', `<div class="pdf-row">
      ${pdfField('Allowed Areas', state.allowedRooms, true)}
      ${pdfField('Off-Limits Areas', state.offLimitsAreas, true)}
    </div>`) +
    pdfGroup('Screen Time', `
      <span class="chip chip--${state.screenTimeAllowed ? 'on' : 'off'}">${state.screenTimeAllowed ? 'Allowed' : 'Not allowed'}</span>
      <div style="margin-top:2mm;">${pdfField('Screen Time Rules', state.screenTimeRules, true)}</div>`) +
    pdfGroup('Rules & Expectations', `
      ${pdfField('Outdoor & Play Rules', state.outdoorRules, true)}
      <div style="margin-top:2mm;">${pdfField('Playdates & Visitors', state.playdateRules, true)}</div>
      <div style="margin-top:2mm;">${pdfField('Discipline Approach', state.disciplineApproach, true)}</div>
      ${state.otherHouseRules ? `<div style="margin-top:2mm;">${pdfField('Other Rules', state.otherHouseRules, true)}</div>` : ''}`)
  );

  // Page 6 — Health & Medical
  const medRows = (state.medications || []).filter(m => m.medication).map(m =>
    `<tr><td>${htmlEnc(m.child)}</td><td>${htmlEnc(m.medication)}</td><td>${htmlEnc(m.dose)}</td><td>${htmlEnc(m.frequency)}</td></tr>`
  ).join('');
  const p6 = bandPage(6, 'Health & Medical', SECTION_ICONS[5],
    pdfGroup('GP / Doctor', `<div class="pdf-row pdf-row-3">
      ${pdfField('Name', state.gpName)}
      ${pdfField('Phone', state.gpPhone)}
      ${pdfField('Address', state.gpAddress)}
    </div>`) +
    pdfGroup('Hospital & Dentist', `<div class="pdf-row">
      ${pdfField('Hospital / A&E', state.hospitalName)}
      ${pdfField('Hospital Phone', state.hospitalPhone)}
    </div><div class="pdf-row">
      ${pdfField('Dentist', state.dentistName)}
      ${pdfField('Dentist Phone', state.dentistPhone)}
    </div>`) +
    (medRows ? pdfGroup('Medications',
      `<table class="pdf-table"><thead><tr><th>Child</th><th>Medication</th><th>Dose</th><th>When / Frequency</th></tr></thead><tbody>${medRows}</tbody></table>`) : '') +
    pdfGroup('Other', `<div class="pdf-row">
      ${pdfField('First Aid Kit Location', state.firstAidLocation)}
      <div></div>
    </div>${pdfField('Medical Notes', state.medicalNotes, true)}`)
  );

  // Page 7 — Emergency Contacts
  const p7 = bandPage(7, 'Emergency Contacts', SECTION_ICONS[6],
    pdfGroup('Primary Contact', `<div class="pdf-row pdf-row-3">
      ${pdfField('Name', state.emergencyContact1Name)}
      ${pdfField('Relationship', state.emergencyContact1Rel)}
      ${pdfField('Phone', state.emergencyContact1Phone)}
    </div>`) +
    pdfGroup('Secondary Contact', `<div class="pdf-row pdf-row-3">
      ${pdfField('Name', state.emergencyContact2Name)}
      ${pdfField('Relationship', state.emergencyContact2Rel)}
      ${pdfField('Phone', state.emergencyContact2Phone)}
    </div>`) +
    pdfGroup('Local & Other Contacts', `<div class="pdf-row">
      ${pdfField('Neighbour / Trusted Adult', state.neighbourName)}
      ${pdfField('Phone', state.neighbourPhone)}
    </div><div class="pdf-row pdf-row-3">
      ${pdfField('Other Contact', state.otherContactName)}
      ${pdfField('Relationship', state.otherContactRel)}
      ${pdfField('Phone', state.otherContactPhone)}
    </div>`) +
    pdfGroup('Emergency Procedure', pdfField('', state.emergencyProcedure, true))
  );

  // Page 8 — House & Practical
  const p8 = bandPage(8, 'House & Practical', SECTION_ICONS[7],
    pdfGroup('Access & WiFi', `<div class="pdf-row">
      ${pdfField('WiFi Name', state.wifiName)}
      ${pdfField('WiFi Password', state.wifiPassword)}
    </div><div class="pdf-row">
      ${pdfField('Alarm Code', state.alarmCode)}
      ${pdfField('Keys', state.keyDetails)}
    </div>`) +
    pdfGroup('Transport', `<div class="pdf-row">
      ${pdfField('Parking', state.parkingInfo)}
      ${pdfField('Car & Child Seats', state.carDetails)}
    </div>`) +
    pdfGroup('Household', `<div class="pdf-row">
      ${pdfField('Pets', state.petsName)}
      ${pdfField('Pet Care', state.petsCare, true)}
    </div><div class="pdf-row">
      ${pdfField('Bin / Recycling Day', state.binDay)}
      ${pdfField('Laundry Notes', state.laundryNotes, true)}
    </div>`) +
    (state.otherPractical ? pdfGroup('Anything Else', pdfField('', state.otherPractical, true)) : '')
  );

  // Back cover
  const nannyName = ''; // Could add a "nanny name" field later
  const backCover = `<div class="page back-cover">
    <div class="back-cover__title">Thank you for caring<br>for our family.</div>
    <div class="back-cover__sub">We're so glad to have you. Please don't hesitate to reach out if you have any questions.</div>
    <div class="back-cover__stars">
      <div class="back-cover__star">${starSVG}</div>
      <div class="back-cover__star">${starSVG}</div>
      <div class="back-cover__star">${starSVG}</div>
      <div class="back-cover__star">${starSVG}</div>
      <div class="back-cover__star">${starSVG}</div>
    </div>
  </div>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${htmlEnc(familyName)} — Nanny Information Guide</title>
<link href="${t.fontImport}" rel="stylesheet">
<style>${css}</style>
</head>
<body>
${coverPage}
${p1}${p2}${p3}${p4}${p5}${p6}${p7}${p8}
${backCover}
<script>window.onload = () => { setTimeout(() => window.print(), 400); }<\/script>
</body>
</html>`;

  win.document.write(html);
  win.document.close();
}

/* ══════════════════════════════════════════
   INIT
══════════════════════════════════════════ */
initGate();
