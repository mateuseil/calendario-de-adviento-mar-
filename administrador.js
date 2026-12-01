// Panel local de pruebas. No altera las reglas de apertura por fecha.
(() => {
  const dialog = $('adminDialog');
  const login = $('adminLogin');
  const tools = $('adminTools');
  const password = $('adminPassword');
  const daySelect = $('adminDay');
  const preview = $('adminGiftPreview');
  const message = $('adminMessage');
  let authenticated = false;

  for (let day = 1; day <= 24; day++) {
    const option = document.createElement('option');
    option.value = String(day);
    option.textContent = `Día ${String(day).padStart(2, '0')}`;
    daySelect.append(option);
  }
  function chosenDay() { return Number(daySelect.value); }
  function updateStatus() {
    const day = chosenDay();
    $('adminDayState').textContent = opened.has(day) ? 'Estado: abierto' : day === todayDay() ? 'Estado: disponible hoy' : dateNumber() > 20261200 + day ? 'Estado: caducado' : 'Estado: bloqueado por fecha';
    $('adminResetDay').disabled = !opened.has(day);
    $('adminResetAll').disabled = opened.size === 0;
  }
  function resetView() {
    authenticated = false;
    login.hidden = false;
    tools.hidden = true;
    preview.hidden = true;
    password.value = '';
    $('adminError').hidden = true;
    message.textContent = '';
  }
  function endSession() { resetView(); dialog.close(); }
  $('adminEntry').onclick = () => {
    resetView();
    daySelect.value = String(todayDay() || 1);
    dialog.showModal();
    password.focus();
  };
  $('adminClose').onclick = $('adminLogout').onclick = endSession;
  dialog.addEventListener('close', resetView);
  login.onsubmit = event => {
    event.preventDefault();
    if (password.value !== ADMIN_PASSWORD || !ADMIN_PASSWORD) {
      $('adminError').hidden = false;
      password.value = '';
      password.focus();
      return;
    }
    authenticated = true;
    password.value = '';
    $('adminError').hidden = true;
    login.hidden = true;
    tools.hidden = false;
    updateStatus();
    daySelect.focus();
  };
  daySelect.onchange = () => { if (!authenticated) return; preview.hidden = true; message.textContent = ''; updateStatus(); };
  $('adminPreview').onclick = () => {
    if (!authenticated) return;
    const day = chosenDay(), gift = regalos[day - 1];
    $('adminGiftArt').src = arts[day - 1];
    $('adminGiftArt').alt = gift.titulo;
    $('adminGiftTitle').textContent = gift.titulo;
    $('adminGiftCategory').textContent = gift.categoria;
    $('adminGiftText').textContent = gift.descripcion;
    $('adminGiftQuote').textContent = gift.frase;
    const link = $('adminGiftLink');
    link.hidden = true;
    link.removeAttribute('href');
    if (gift.enlace) {
      try {
        const url = new URL(gift.enlace, document.baseURI);
        if (['https:', 'http:', 'file:'].includes(url.protocol)) {
          link.href = url.href;
          link.textContent = gift.textoEnlace || 'Abrir regalo';
          link.hidden = false;
        }
      } catch {}
    }
    preview.hidden = false;
    message.textContent = 'Vista previa: el progreso no se ha modificado.';
  };
  function refreshCalendar() {
    selected = [...opened].at(-1) || null;
    detail(selected);
    render();
    preview.hidden = true;
    updateStatus();
  }
  $('adminResetDay').onclick = () => {
    if (!authenticated || !opened.has(chosenDay())) return;
    const day = chosenDay();
    if (!confirm(`¿Volver a cerrar el día ${day}? Si su fecha ya pasó, quedará caducado.`)) return;
    opened.delete(day);
    save();
    refreshCalendar();
    message.textContent = `Día ${day} cerrado. Vuelve a respetar su fecha original.`;
  };
  $('adminResetAll').onclick = () => {
    if (!authenticated || !opened.size) return;
    if (!confirm('¿Reiniciar las 24 casillas en este navegador? No se pueden recuperar los días caducados.')) return;
    opened.clear();
    save();
    refreshCalendar();
    message.textContent = 'Progreso reiniciado en este navegador.';
  };
})();
