// ============================================================
// JUEGO 1: ¿Phishing o No?
// ============================================================

const PHISHING_SCENARIOS = [
  {
    type: 'email',
    isPhishing: true,
    from_name: 'Correos España',
    from_addr: 'notificaciones@correos-aviso-paquete.net',
    subject: '⚠ Tu paquete está retenido — gastos pendientes',
    body: `Estimado cliente,<br><br>
    Su paquete <strong>ES892341KK</strong> no ha podido ser entregado por gastos de aduana pendientes de <strong>1,99 €</strong>.<br><br>
    Tiene <strong>48 horas</strong> para regularizar el pago o el paquete será devuelto al remitente.<br><br>
    <span class="fake-link">► PAGAR AHORA y recibir mi paquete</span>`,
    clues: ['El dominio del remitente es "correos-aviso-paquete.net", no "correos.es"', 'La urgencia de 48 horas es una táctica de presión', 'Correos nunca pide pagos por correo electrónico con este formato'],
    explanation: 'Esta es una de las estafas más comunes en España. Correos nunca solicita pagos por email con enlaces. Si tienes un paquete real, ve directamente a correos.es y consulta con tu número de seguimiento.'
  },
  {
    type: 'email',
    isPhishing: false,
    from_name: 'Google',
    from_addr: 'no-reply@accounts.google.com',
    subject: 'Nuevo inicio de sesión en tu cuenta de Google',
    body: `Se ha iniciado sesión en tu cuenta de Google desde un nuevo dispositivo.<br><br>
    <strong>Dispositivo:</strong> Chrome en Windows 10<br>
    <strong>Ubicación aproximada:</strong> Madrid, España<br>
    <strong>Hora:</strong> Hoy a las 10:23<br><br>
    Si fuiste tú, no necesitas hacer nada más.<br>
    Si <strong>no</strong> fuiste tú, asegura tu cuenta inmediatamente.`,
    clues: ['El dominio es accounts.google.com — completamente legítimo', 'No pide ninguna contraseña ni dato personal', 'No hay enlace de pago ni urgencia extrema', 'Proporciona información específica del dispositivo'],
    explanation: 'Este es un correo legítimo de alerta de seguridad de Google. No pide credenciales ni tiene urgencia exagerada. El dominio accounts.google.com es el real de Google. Este tipo de alertas son útiles para detectar accesos no autorizados.'
  },
  {
    type: 'sms',
    isPhishing: true,
    from_name: 'BBVA-BANCO',
    body: 'BBVA: Detectamos un acceso sospechoso en su cuenta. Para evitar el bloqueo verifique sus datos en: bbva-seguridad-clientes.es/verifica',
    clues: ['El dominio del enlace es "bbva-seguridad-clientes.es", no "bbva.es"', 'Tu banco NUNCA envía enlaces por SMS para verificar datos', 'Genera alarma para que actúes sin pensar'],
    explanation: 'El dominio real de BBVA es bbva.es. Cualquier variación como "bbva-seguridad-clientes.es" es una web falsa. Los bancos nunca piden verificar credenciales a través de enlaces en SMS. Ante cualquier duda, llama al número del dorso de tu tarjeta.'
  },
  {
    type: 'whatsapp',
    isPhishing: true,
    from_name: '+34 634 812 XXX',
    from_desc: 'Número desconocido',
    messages: [
      { text: 'Hola mamá, soy yo. Me quedé sin móvil, este es el de una amiga. ¿Puedes hablar?', time: '11:02' },
      { text: 'Es que tuve un accidente pequeño con el coche y necesito pagar el taller ahora. Me piden 280€ y no tengo tarjeta encima.', time: '11:04' },
      { text: 'Por favor, necesito que me hagas una transferencia urgente. Te devuelvo esta tarde cuando llegue a casa.', time: '11:05' }
    ],
    clues: ['El mensaje llega de un número completamente desconocido', 'Apela a las emociones: accidente, urgencia, confianza', 'Nunca llames al número nuevo — llama al número de siempre de tu hijo/a', 'Esta estafa se llama "el hijo en apuros" y es muy frecuente'],
    explanation: 'Esta estafa explota las emociones de los padres. La solución es sencilla: llama al número antiguo de tu hijo/a para verificar. Si no coge, escríbele al número que ya tenías. Nunca envíes dinero sin verificar por un canal que ya conozcas.'
  },
  {
    type: 'email',
    isPhishing: false,
    from_name: 'Amazon',
    from_addr: 'auto-confirm@amazon.es',
    subject: 'Tu pedido ha sido enviado — Auriculares Sony WH-1000XM5',
    body: `Hola, tu pedido está en camino.<br><br>
    <strong>Pedido #408-7291834-0012345</strong><br>
    Auriculares Sony WH-1000XM5 · 1 unidad<br>
    <strong>Entrega estimada:</strong> mañana antes de las 22:00<br>
    <strong>Dirección:</strong> Calle ******, Madrid<br><br>
    Puedes seguir tu pedido en tu cuenta de Amazon.<br><br>
    <em>Si no realizaste este pedido, accede a tu cuenta de Amazon directamente desde el navegador.</em>`,
    clues: ['El dominio es amazon.es — correcto', 'No pide contraseña ni datos adicionales', 'Oculta parte de la dirección por seguridad (buena práctica)', 'No hay urgencia ni amenazas', 'Referencia a un pedido con número real'],
    explanation: 'Este es un correo legítimo de confirmación de Amazon. Fíjate: dominio correcto, no pide datos, no hay enlaces sospechosos ni urgencia. Amazon siempre recomendará ir a tu cuenta directamente desde el navegador si tienes dudas.'
  },
  {
    type: 'email',
    isPhishing: true,
    from_name: 'Sorteo Nacional Online',
    from_addr: 'premios@sorteo-nacional-2024winners.com',
    subject: '🎉 ¡ENHORABUENA! Ha sido seleccionado como ganador — Premio: 500€',
    body: `Estimado usuario,<br><br>
    Ha sido <strong>seleccionado aleatoriamente</strong> como ganador de nuestro sorteo mensual entre todos los usuarios registrados en internet.<br><br>
    Su premio es de <strong>500 €</strong> en efectivo, transferibles directamente a su cuenta.<br><br>
    Para reclamar su premio debe facilitarnos sus datos bancarios en las próximas <strong>24 horas</strong>, pasadas las cuales el premio será reasignado.<br><br>
    <span class="fake-link">► RECLAMAR MI PREMIO AHORA</span>`,
    clues: ['No te inscribiste en ningún sorteo — no puedes haber ganado', 'El dominio es inventado: "sorteo-nacional-2024winners.com"', 'Pide datos bancarios — ningún sorteo legítimo hace esto por email', 'La urgencia de 24 horas es para que no pienses'],
    explanation: 'Si no participaste en un sorteo, es imposible que hayas ganado. Esta estafa es un clásico. Nunca des datos bancarios por correo electrónico. Ningún organismo legítimo distribuye premios de esta manera.'
  },
  {
    type: 'sms',
    isPhishing: true,
    from_name: 'MRW',
    body: 'MRW: Tu paquete no pudo entregarse hoy. Reprograma la entrega antes de 24h: mrw-reentrega-cliente.es/reprog — Código: ES44823',
    clues: ['El dominio es "mrw-reentrega-cliente.es", no mrw.es', 'MRW no envía SMS con enlaces de este tipo para reprogramar', 'La urgencia de 24h presiona para actuar sin verificar', 'El código parece oficial pero es inventado para dar credibilidad'],
    explanation: 'Esta es la estafa de "paquete no entregado" aplicada a MRW. El dominio real de MRW es mrw.es. Si esperas un paquete, ve directamente a la web oficial y usa el localizador con tu número de seguimiento real.'
  },
  {
    type: 'sms',
    isPhishing: false,
    from_name: 'SANTANDER',
    body: 'Tu código de confirmación para la compra de 67,50€ en ZARA ONLINE es: 847291. Válido 3 min. Si no reconoces esta operación, llama al 915 123 123.',
    clues: ['Es un código OTP que TÚ solicitaste al hacer una compra', 'Proporciona detalles específicos de la operación (importe y comercio)', 'Da un número de teléfono oficial para dudas', 'No pide que hagas clic en ningún enlace ni que respondas'],
    explanation: 'Este SMS es legítimo: es un código de un solo uso (OTP) para confirmar una compra que tú iniciaste. Fíjate: tiene detalles de la operación, un teléfono oficial y no te pide nada más. Si recibes un OTP sin haber hecho tú la operación, llama al banco inmediatamente.'
  }
];

let phishingState = {};

function startPhishingGame() {
  phishingState = {
    current: 0,
    score: 0,
    answers: []
  };
  renderPhishingScenario();
  showScreen('screen-game-phishing');
}

function renderPhishingScenario() {
  const sc = PHISHING_SCENARIOS[phishingState.current];
  const total = PHISHING_SCENARIOS.length;
  const current = phishingState.current;

  document.getElementById('ph-progress-label').textContent = `Escenario ${current + 1} de ${total}`;
  document.getElementById('ph-progress-bar').style.width = ((current + 1) / total * 100) + '%';

  const container = document.getElementById('ph-scenario');
  container.innerHTML = buildScenarioHTML(sc);

  document.getElementById('ph-feedback').style.display = 'none';
  document.getElementById('ph-btns').style.display = 'flex';
  document.getElementById('ph-next-btn').style.display = 'none';

  document.getElementById('ph-btn-phishing').onclick = () => answerPhishing(true);
  document.getElementById('ph-btn-legit').onclick = () => answerPhishing(false);
}

function buildScenarioHTML(sc) {
  if (sc.type === 'email') {
    return `
      <div class="mock-email">
        <div class="mock-email-header">
          <div class="mock-email-icon">📧</div>
          <div class="mock-email-meta">
            <div class="mock-label">CORREO ELECTRÓNICO</div>
            <div class="mock-from"><span class="mock-from-name">${sc.from_name}</span> <span class="mock-from-addr">&lt;${sc.from_addr}&gt;</span></div>
            <div class="mock-subject">${sc.subject}</div>
          </div>
        </div>
        <div class="mock-email-body">${sc.body}</div>
      </div>`;
  }
  if (sc.type === 'sms') {
    return `
      <div class="mock-sms">
        <div class="mock-sms-header">
          <div class="mock-sms-icon">💬</div>
          <div class="mock-label">SMS de: <strong>${sc.from_name}</strong></div>
        </div>
        <div class="mock-sms-bubble">${sc.body}</div>
      </div>`;
  }
  if (sc.type === 'whatsapp') {
    const msgs = sc.messages.map(m =>
      `<div class="mock-wa-bubble received"><p>${m.text}</p><span class="mock-wa-time">${m.time}</span></div>`
    ).join('');
    return `
      <div class="mock-whatsapp">
        <div class="mock-wa-header">
          <div class="mock-wa-avatar">?</div>
          <div class="mock-wa-info">
            <div class="mock-wa-name">${sc.from_name}</div>
            <div class="mock-wa-sub">${sc.from_desc}</div>
          </div>
        </div>
        <div class="mock-wa-chat">${msgs}</div>
      </div>`;
  }
  return '';
}

function answerPhishing(userSaidPhishing) {
  const sc = PHISHING_SCENARIOS[phishingState.current];
  const isCorrect = userSaidPhishing === sc.isPhishing;
  if (isCorrect) phishingState.score++;
  phishingState.answers.push({ isCorrect, scenario: sc });

  document.getElementById('ph-btns').style.display = 'none';

  const fb = document.getElementById('ph-feedback');
  fb.style.display = 'block';
  fb.className = 'ph-feedback ' + (isCorrect ? 'ph-ok' : 'ph-fail');

  const resultLabel = sc.isPhishing ? '🎣 Era PHISHING' : '✅ Era LEGÍTIMO';
  const correctLabel = isCorrect ? '¡Correcto!' : 'Incorrecto';

  const cluesHTML = sc.clues.map(c => `<li>${c}</li>`).join('');
  fb.innerHTML = `
    <div class="ph-result-badge ${isCorrect ? 'ok' : 'fail'}">${correctLabel} — ${resultLabel}</div>
    <p class="ph-explanation">${sc.explanation}</p>
    <div class="ph-clues">
      <strong>Pistas clave:</strong>
      <ul>${cluesHTML}</ul>
    </div>
  `;

  const nextBtn = document.getElementById('ph-next-btn');
  nextBtn.style.display = 'inline-block';
  const isLast = phishingState.current >= PHISHING_SCENARIOS.length - 1;
  nextBtn.textContent = isLast ? 'Ver resultados' : 'Siguiente →';
  nextBtn.onclick = isLast ? showPhishingResults : () => {
    phishingState.current++;
    renderPhishingScenario();
  };
}

function showPhishingResults() {
  const { score, answers } = phishingState;
  const total = PHISHING_SCENARIOS.length;
  const pct = Math.round(score / total * 100);

  let icon, cls, msg;
  if (pct >= 80) { icon = '🏆'; cls = 'great'; msg = '¡Eres un detector de phishing experto! Tus reflejos digitales están afilados.'; }
  else if (pct >= 60) { icon = '👍'; cls = 'ok'; msg = 'Bien hecho. Repasa los que fallaste para reconocer esas señales la próxima vez.'; }
  else { icon = '📚'; cls = 'low'; msg = 'Los estafadores son listos. Practica más y recuerda las pistas clave de cada escenario.'; }

  document.getElementById('ph-res-icon').textContent = icon;
  document.getElementById('ph-res-score').textContent = score + '/' + total;
  document.getElementById('ph-res-score').className = 'results-score ' + cls;
  document.getElementById('ph-res-msg').textContent = msg;

  showScreen('screen-ph-results');
}


// ============================================================
// JUEGO 2: Analizador de Contraseñas
// ============================================================

function analyzePassword(pw) {
  if (!pw) return { score: 0, level: 0, label: '—', color: '#8b949e', criteria: getCriteria('') };

  let score = 0;

  if (pw.length >= 8)  score += 2;
  if (pw.length >= 12) score += 2;
  if (pw.length >= 16) score += 2;
  if (pw.length >= 20) score += 1;

  const hasLower  = /[a-z]/.test(pw);
  const hasUpper  = /[A-Z]/.test(pw);
  const hasDigit  = /[0-9]/.test(pw);
  const hasSymbol = /[^a-zA-Z0-9]/.test(pw);

  if (hasLower)  score += 1;
  if (hasUpper)  score += 2;
  if (hasDigit)  score += 2;
  if (hasSymbol) score += 3;

  const common = ['123456','password','contraseña','qwerty','abcdef','111111','123123','letmein','welcome','admin'];
  for (const c of common) {
    if (pw.toLowerCase().includes(c)) { score -= 4; break; }
  }

  if (/(.)\1{2,}/.test(pw)) score -= 2;

  score = Math.max(0, Math.min(14, score));

  const levels = [
    { min: 0,  label: 'Muy débil',  color: '#f85149' },
    { min: 4,  label: 'Débil',      color: '#f0a050' },
    { min: 7,  label: 'Media',      color: '#f0c040' },
    { min: 10, label: 'Fuerte',     color: '#39d353' },
    { min: 13, label: 'Muy fuerte', color: '#00d4ff' }
  ];

  let levelIdx = 0;
  for (let i = levels.length - 1; i >= 0; i--) {
    if (score >= levels[i].min) { levelIdx = i; break; }
  }

  return {
    score,
    level: levelIdx,
    label: levels[levelIdx].label,
    color: levels[levelIdx].color,
    pct: Math.round(score / 14 * 100),
    criteria: getCriteria(pw)
  };
}

function getCriteria(pw) {
  return [
    { label: 'Al menos 8 caracteres',   ok: pw.length >= 8 },
    { label: 'Al menos 12 caracteres',  ok: pw.length >= 12 },
    { label: 'Letras minúsculas (a-z)', ok: /[a-z]/.test(pw) },
    { label: 'Letras mayúsculas (A-Z)', ok: /[A-Z]/.test(pw) },
    { label: 'Números (0-9)',           ok: /[0-9]/.test(pw) },
    { label: 'Símbolos (!@#$%...)',     ok: /[^a-zA-Z0-9]/.test(pw) }
  ];
}

function estimateCrackTime(pw) {
  if (!pw) return '—';
  let charSpace = 0;
  if (/[a-z]/.test(pw)) charSpace += 26;
  if (/[A-Z]/.test(pw)) charSpace += 26;
  if (/[0-9]/.test(pw)) charSpace += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) charSpace += 32;
  if (charSpace === 0) return 'instantáneo';

  const combinations = Math.pow(charSpace, pw.length);
  const attemptsPerSecond = 10e9;
  const seconds = combinations / attemptsPerSecond;

  if (seconds < 1)            return 'menos de 1 segundo';
  if (seconds < 60)           return `${Math.round(seconds)} segundos`;
  if (seconds < 3600)         return `${Math.round(seconds / 60)} minutos`;
  if (seconds < 86400)        return `${Math.round(seconds / 3600)} horas`;
  if (seconds < 31536000)     return `${Math.round(seconds / 86400)} días`;
  if (seconds < 3153600000)   return `${Math.round(seconds / 31536000)} años`;
  if (seconds < 3.15e13)      return `${Math.round(seconds / 3153600000)} siglos`;
  return 'millones de años';
}

function getTips(pw) {
  const tips = [];
  if (!pw) return ['Empieza a escribir una contraseña para ver el análisis.'];
  if (pw.length < 8)  tips.push('Añade más caracteres — mínimo 8, mejor 12 o más.');
  if (pw.length >= 8 && pw.length < 12) tips.push('Alarga la contraseña hasta 12+ caracteres para mayor seguridad.');
  if (!/[A-Z]/.test(pw)) tips.push('Añade al menos una letra mayúscula (A-Z).');
  if (!/[0-9]/.test(pw)) tips.push('Incluye al menos un número.');
  if (!/[^a-zA-Z0-9]/.test(pw)) tips.push('Añade un símbolo como ! @ # $ % & * ?');
  const common = ['123456','password','contraseña','qwerty','abcdef','111111'];
  for (const c of common) {
    if (pw.toLowerCase().includes(c)) {
      tips.push(`Evita secuencias comunes como "${c}" — son lo primero que prueban los atacantes.`);
      break;
    }
  }
  if (/(.)\1{2,}/.test(pw)) tips.push('Evita repetir el mismo carácter más de dos veces seguidas.');
  if (tips.length === 0) tips.push('¡Excelente contraseña! Recuerda usar una diferente en cada servicio.');
  return tips;
}

function initPasswordGame() {
  const input = document.getElementById('pw-input');
  const toggleBtn = document.getElementById('pw-toggle');

  input.value = '';
  updatePasswordAnalysis('');

  input.addEventListener('input', () => updatePasswordAnalysis(input.value));

  toggleBtn.addEventListener('click', () => {
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    toggleBtn.textContent = isPassword ? '🙈 Ocultar' : '👁 Mostrar';
  });
}

function updatePasswordAnalysis(pw) {
  const result = analyzePassword(pw);
  const crackTime = estimateCrackTime(pw);
  const tips = getTips(pw);

  const bar = document.getElementById('pw-strength-bar');
  const label = document.getElementById('pw-strength-label');
  const crackEl = document.getElementById('pw-crack-time');
  const criteriaEl = document.getElementById('pw-criteria');
  const tipsEl = document.getElementById('pw-tips');

  bar.style.width = (pw ? result.pct : 0) + '%';
  bar.style.background = result.color;
  label.textContent = pw ? result.label : '—';
  label.style.color = result.color;

  crackEl.textContent = crackTime;

  criteriaEl.innerHTML = result.criteria.map(c => `
    <div class="pw-criterion ${c.ok ? 'met' : ''}">
      <span class="pw-crit-icon">${c.ok ? '✓' : '○'}</span>
      <span>${c.label}</span>
    </div>
  `).join('');

  tipsEl.innerHTML = tips.map(t => `<li>${t}</li>`).join('');
}


// ============================================================
// JUEGO 3: Inspector de Permisos
// ============================================================

const PERMISSION_APPS = [
  {
    name: 'Linterna Ultra',
    icon: '🔦',
    desc: 'Enciende el flash de tu móvil como linterna. Sencilla y rápida.',
    permissions: [
      { name: 'Cámara (acceso al flash)', icon: '📸', shouldAccept: true,  reason: 'Necesita el hardware del flash para funcionar como linterna.' },
      { name: 'Ubicación GPS exacta',     icon: '📍', shouldAccept: false, reason: 'Una linterna no necesita saber dónde estás. Permiso innecesario y sospechoso.' },
      { name: 'Contactos del teléfono',   icon: '👥', shouldAccept: false, reason: 'Sin ninguna justificación posible. Puede usar tus contactos para spam o venderlos.' },
      { name: 'Micrófono',                icon: '🎙', shouldAccept: false, reason: 'Una linterna no necesita escucharte. Podría usarse para espiarte.' }
    ]
  },
  {
    name: 'App de Mensajería',
    icon: '💬',
    desc: 'Mensajes, llamadas y videollamadas con tus contactos. Similar a WhatsApp.',
    permissions: [
      { name: 'Contactos del teléfono',   icon: '👥', shouldAccept: true,  reason: 'Imprescindible para saber a quién puedes escribir y llamar.' },
      { name: 'Cámara',                   icon: '📸', shouldAccept: true,  reason: 'Necesaria para hacer fotos, vídeos y videollamadas.' },
      { name: 'Micrófono',                icon: '🎙', shouldAccept: true,  reason: 'Necesario para mensajes de voz y llamadas de audio.' },
      { name: 'Ubicación siempre activa', icon: '📍', shouldAccept: false, reason: 'No necesita tu ubicación constantemente en segundo plano. Concede solo "al usar la app" si quieres compartir ubicación puntualmente.' }
    ]
  },
  {
    name: 'Juego de Puzzles',
    icon: '🧩',
    desc: 'Juego de rompecabezas offline para entretenerte. Sin multijugador ni chat.',
    permissions: [
      { name: 'Almacenamiento interno',   icon: '💾', shouldAccept: true,  reason: 'Necesario para guardar tu progreso y los niveles descargados.' },
      { name: 'Leer tus SMS',             icon: '💬', shouldAccept: false, reason: 'Un juego offline no tiene ninguna razón para leer tus mensajes. Señal de alerta.' },
      { name: 'Contactos del teléfono',   icon: '👥', shouldAccept: false, reason: 'Un puzzle sin multijugador no necesita tus contactos.' },
      { name: 'Cámara',                   icon: '📸', shouldAccept: false, reason: 'Sin realidad aumentada ni fotos en el juego, la cámara no es necesaria.' }
    ]
  },
  {
    name: 'App de tu Banco',
    icon: '🏦',
    desc: 'App oficial de banca móvil para consultar y gestionar tu cuenta corriente.',
    permissions: [
      { name: 'Cámara',                   icon: '📸', shouldAccept: true,  reason: 'Necesaria para escanear cheques, documentos de identidad o códigos QR de pagos.' },
      { name: 'Notificaciones',           icon: '🔔', shouldAccept: true,  reason: 'Imprescindibles para recibir alertas de movimientos y códigos 2FA.' },
      { name: 'Biometría (huella/cara)',   icon: '👆', shouldAccept: true,  reason: 'Para autenticarte de forma rápida y segura en lugar de introducir el PIN siempre.' },
      { name: 'Ubicación siempre activa', icon: '📍', shouldAccept: false, reason: 'No necesita tu ubicación constante. Puede pedirla puntualmente para localizar cajeros, pero no en segundo plano.' }
    ]
  },
  {
    name: 'App del Tiempo',
    icon: '🌤',
    desc: 'Previsión meteorológica para tu zona con alertas de lluvia y temperatura.',
    permissions: [
      { name: 'Ubicación (al usar la app)', icon: '📍', shouldAccept: true,  reason: 'Necesaria para darte el tiempo de tu ciudad. Sin ubicación no puede ser precisa.' },
      { name: 'Notificaciones',             icon: '🔔', shouldAccept: true,  reason: 'Útiles para alertas de lluvia, nieve o temperatura extrema.' },
      { name: 'Contactos del teléfono',     icon: '👥', shouldAccept: false, reason: 'Una app del tiempo no necesita acceso a tus contactos. Señal de que recopila datos para vender.' },
      { name: 'Micrófono',                  icon: '🎙', shouldAccept: false, reason: 'Sin función de búsqueda por voz, el micrófono no es necesario para ver el tiempo.' }
    ]
  }
];

let permState = {};

function startPermissionsGame() {
  permState = {
    appIndex: 0,
    decisions: Array.from({ length: PERMISSION_APPS.length }, (_, ai) =>
      Array(PERMISSION_APPS[ai].permissions.length).fill(null)
    ),
    confirmed: Array(PERMISSION_APPS.length).fill(false),
    score: 0,
    maxScore: PERMISSION_APPS.reduce((s, a) => s + a.permissions.length, 0)
  };
  renderPermApp(0);
  showScreen('screen-game-permissions');
}

function renderPermApp(appIdx) {
  permState.appIndex = appIdx;
  const app = PERMISSION_APPS[appIdx];

  document.getElementById('perm-app-icon').textContent = app.icon;
  document.getElementById('perm-app-name').textContent = app.name;
  document.getElementById('perm-app-desc').textContent = app.desc;
  document.getElementById('perm-progress-label').textContent =
    `App ${appIdx + 1} de ${PERMISSION_APPS.length}`;
  document.getElementById('perm-progress-bar').style.width =
    ((appIdx + 1) / PERMISSION_APPS.length * 100) + '%';

  const permList = document.getElementById('perm-list');
  permList.innerHTML = '';

  app.permissions.forEach((perm, pi) => {
    const current = permState.decisions[appIdx][pi];
    const item = document.createElement('div');
    item.className = 'perm-item';
    item.dataset.pi = pi;
    item.innerHTML = `
      <div class="perm-item-info">
        <span class="perm-icon">${perm.icon}</span>
        <span class="perm-name">${perm.name}</span>
      </div>
      <div class="perm-toggles">
        <button class="perm-btn accept ${current === true ? 'active' : ''}" data-pi="${pi}" data-val="true">Permitir</button>
        <button class="perm-btn deny  ${current === false ? 'active' : ''}" data-pi="${pi}" data-val="false">Denegar</button>
      </div>
    `;
    permList.appendChild(item);
  });

  permList.querySelectorAll('.perm-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pi = parseInt(btn.dataset.pi);
      const val = btn.dataset.val === 'true';
      permState.decisions[appIdx][pi] = val;
      renderPermApp(appIdx);
    });
  });

  const confirmBtn = document.getElementById('perm-confirm-btn');
  const allDecided = permState.decisions[appIdx].every(d => d !== null);
  confirmBtn.disabled = !allDecided;
  confirmBtn.onclick = () => confirmPermApp(appIdx);

  document.getElementById('perm-reveal').style.display = 'none';
  document.getElementById('perm-confirm-btn').style.display = 'block';
  document.getElementById('perm-next-btn').style.display = 'none';
}

function confirmPermApp(appIdx) {
  const app = PERMISSION_APPS[appIdx];
  let appScore = 0;

  const revealEl = document.getElementById('perm-reveal');
  revealEl.style.display = 'block';
  revealEl.innerHTML = '';

  app.permissions.forEach((perm, pi) => {
    const userDecision = permState.decisions[appIdx][pi];
    const correct = userDecision === perm.shouldAccept;
    if (correct) appScore++;

    const correctLabel = perm.shouldAccept ? 'Permitir' : 'Denegar';
    const userLabel = userDecision ? 'Permitir' : 'Denegar';

    const row = document.createElement('div');
    row.className = 'perm-reveal-row ' + (correct ? 'ok' : 'fail');
    row.innerHTML = `
      <span class="perm-icon">${perm.icon}</span>
      <div class="perm-reveal-info">
        <span class="perm-name">${perm.name}</span>
        <span class="perm-reveal-verdict">
          ${correct ? '✓' : '✗'} Tu respuesta: <strong>${userLabel}</strong>
          ${!correct ? `— Correcto era: <strong>${correctLabel}</strong>` : ''}
        </span>
        <span class="perm-reveal-reason">${perm.reason}</span>
      </div>
    `;
    revealEl.appendChild(row);
  });

  permState.score += appScore;
  document.getElementById('perm-confirm-btn').style.display = 'none';

  const nextBtn = document.getElementById('perm-next-btn');
  nextBtn.style.display = 'block';
  const isLast = appIdx >= PERMISSION_APPS.length - 1;
  nextBtn.textContent = isLast ? 'Ver resultados finales' : `Siguiente app →`;
  nextBtn.onclick = isLast ? showPermissionsResults : () => renderPermApp(appIdx + 1);
}

function showPermissionsResults() {
  const { score, maxScore } = permState;
  const pct = Math.round(score / maxScore * 100);

  let icon, cls, msg;
  if (pct >= 80) { icon = '🛡️'; cls = 'great'; msg = '¡Eres un experto en permisos! Sabes exactamente qué datos merecen estar protegidos.'; }
  else if (pct >= 60) { icon = '👍'; cls = 'ok'; msg = 'Bien. Tienes buenos instintos, pero hay permisos que merece la pena revisar.'; }
  else { icon = '📚'; cls = 'low'; msg = 'Recuerda la regla: si un permiso no tiene sentido para la función de la app, deniégalo siempre.'; }

  document.getElementById('perm-res-icon').textContent = icon;
  document.getElementById('perm-res-score').textContent = score + '/' + maxScore;
  document.getElementById('perm-res-score').className = 'results-score ' + cls;
  document.getElementById('perm-res-msg').textContent = msg;

  showScreen('screen-perm-results');
}
