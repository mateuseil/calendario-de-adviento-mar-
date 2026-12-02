// Panel local. Los permisos globales se publican desde GitHub, no desde este panel.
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
    $('adminDayState').textContent = opened.has(day) ? 'Estado: abierto' : canRecover(day) ? 'Estado: reactivado · listo para abrir' : day === todayDay() ? 'Estado: disponible hoy' : dateNumber() > 20261200 + day ? 'Estado: caducado' : 'Estado: bloqueado por fecha';
    $('adminResetDay').disabled = !opened.has(day);
    $('adminResetAll').disabled = opened.size === 0;
    $('adminRecoverDay').disabled = !recoveryLoaded || !isExpired(day) || recovery.has(day);
    $('adminRevokeDay').disabled = !recoveryLoaded || !recovery.has(day);
    if (!recoveryLoaded) $('adminDayState').textContent += ' · Configuración global no disponible';
    else if (recovery.has(day)) $('adminDayState').textContent += ' · Permiso global publicado';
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
  // Genera el JSON para pegar en GitHub. Nunca se almacenan tokens de GitHub en el navegador.
  function proposeConfig(day, enable) {
    const next = new Set(recovery);
    if (enable) next.add(day); else next.delete(day);
    const json = JSON.stringify({diasReactivados: [...next].sort((a,b)=>a-b)}, null, 2);
    window.prompt('Copia este contenido y sustituye reactivaciones.json en GitHub. Guarda con Commit changes.', json);
    message.textContent = 'El permiso no cambiará hasta que publiques el JSON en GitHub Pages.';
  }
  $('adminRecoverDay').onclick = () => {
    if (!authenticated || !recoveryLoaded || !isExpired(chosenDay()) || recovery.has(chosenDay())) return;
    proposeConfig(chosenDay(), true);
  };
  $('adminRevokeDay').onclick = () => {
    if (!authenticated || !recoveryLoaded || !recovery.has(chosenDay())) return;
    proposeConfig(chosenDay(), false);
  };
  document.addEventListener('reactivaciones-actualizadas',()=>{if(authenticated)updateStatus()});
  $('adminResetDay').onclick = () => {
    if (!authenticated || !opened.has(chosenDay())) return;
    const day = chosenDay();
    if (!confirm(`¿Volver a cerrar el día ${day}? Si tiene permiso global seguirá disponible; de lo contrario respetará su fecha.`)) return;
    opened.delete(day);
    save();
    refreshCalendar();
    message.textContent = `Día ${day} cerrado. Se conserva el permiso global, si existe.`;
  };
  $('adminResetAll').onclick = () => {
    if (!authenticated || !opened.size) return;
    if (!confirm('¿Reiniciar las 24 casillas en este navegador? Los permisos globales no cambiarán.')) return;
    opened.clear();
    save();
    refreshCalendar();
    message.textContent = 'Progreso reiniciado en este navegador.';
  };
})();
