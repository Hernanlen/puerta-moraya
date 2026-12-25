/* Puerta Moraya. Sin dependencias. Si este archivo falta, la página se lee igual. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');

  /* Menú en teléfono */
  const boton = $('.menu-boton'), menu = $('#menu'), cabecera = $('#cabecera');
  const abierto = () => boton.getAttribute('aria-expanded') === 'true';
  const pon = si => { boton.setAttribute('aria-expanded', si); menu.classList.toggle('abierto', si); cabecera.classList.toggle('con-menu', si); };
  boton.addEventListener('click', () => pon(!abierto()));
  menu.addEventListener('click', e => { if (e.target.closest('a')) pon(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && abierto()) { pon(false); boton.focus(); } });
  document.addEventListener('pointerdown', e => { if (abierto() && !cabecera.contains(e.target)) pon(false); });
  cabecera.addEventListener('focusout', e => { if (abierto() && e.relatedTarget && !cabecera.contains(e.relatedTarget)) pon(false); });
  matchMedia('(min-width: 860px)').addEventListener('change', () => pon(false));

  /* Sección actual en el menú */
  const marca = id => $$('a', menu).forEach(a => a.hash === '#' + id && !a.matches('.menu-contacto') ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
  const vista = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) marca(e.target.id); }), { rootMargin: '-35% 0px -60% 0px' });
  [$('#inicio'), ...$$('[data-seccion]')].forEach(s => vista.observe(s));

  /* Portada: el plato elegido y el color */
  const portada = $('.portada'), mesa = $('.mesa'), fondo = $('.fondo'), fuentes = $$('.fuente'), pausa = $('.pausa');
  const tono = t => getComputedStyle(document.documentElement).getPropertyValue('--' + t).trim();
  let actual = fuentes[0], reloj = 0, solo = !quieto.matches, visible = true;
  const grande = f => { const i = $('img', f), u = i.dataset.grande; if (!u) return; delete i.dataset.grande; const n = new Image(); n.src = u; n.decode().then(() => { i.src = u; }, () => {}); };
  const ola = (f, tema) => {
    if (quieto.matches) { fondo.replaceChildren(); fondo.dataset.tema = tema; return; }
    const p = portada.getBoundingClientRect(), r = f.getBoundingClientRect(), x = r.left + r.width / 2 - p.left, y = r.top + r.height / 2 - p.top;
    const lejos = Math.hypot(Math.max(x, p.width - x), Math.max(y, p.height - y)), o = document.createElement('div');
    o.className = 'ola'; o.dataset.tema = tema; fondo.append(o);
    o.animate({ clipPath: [`circle(${r.width * .4}px at ${x}px ${y}px)`, `circle(${lejos + 4}px at ${x}px ${y}px)`] }, { duration: 950, easing: 'cubic-bezier(.45,0,.15,1)' })
      .finished.then(() => { fondo.dataset.tema = tema; while (fondo.firstChild && fondo.firstChild !== o) fondo.firstChild.remove(); o.remove(); }, () => {});
  };
  const elige = (f, avisa) => {
    if (f === actual) return;
    const antes = actual, tema = f.dataset.tema; actual = f;
    mesa.classList.add('lista'); grande(f); ola(f, tema);
    fuentes.forEach(x => x.classList.toggle('sube', x === f));
    antes.dataset.lugar = f.dataset.lugar; f.dataset.lugar = '0';
    antes.removeAttribute('aria-current'); f.setAttribute('aria-current', 'true');
    if (f.dataset.giro === '1') { const i = $('img', f), v = (+i.dataset.v || 0) + 1; i.dataset.v = v; i.style.setProperty('--r', v * 360 + 'deg'); }
    $$('.ficha').forEach(x => {
      const si = x.dataset.id === f.dataset.id;
      if (si) { x.classList.add('entra'); x.offsetWidth; x.classList.remove('entra'); }
      x.classList.toggle('activa', si);
    });
    document.documentElement.dataset.tema = tema; tinte();
    if (avisa) $('[data-mesa-estado]').textContent = $('.ficha.activa').textContent;
  };
  const tinte = () => { $('meta[name=theme-color]').content = cabecera.classList.contains('sobre') ? tono(actual.dataset.tema) : '#ffffff'; };
  const pasa = (n, avisa) => elige(fuentes[(fuentes.indexOf(actual) + n + fuentes.length) % fuentes.length], avisa);
  const cuenta = () => { clearTimeout(reloj); if (solo && visible && !document.hidden && !mesa.matches(':hover') && !mesa.contains(document.activeElement)) reloj = setTimeout(() => { pasa(1); cuenta(); }, 5200); };
  const automatico = si => { solo = si; pausa.classList.toggle('parada', !si); $('.oculto', pausa).textContent = si ? 'Pausar el cambio de platos' : 'Cambiar los platos solos'; cuenta(); };
  pausa.hidden = quieto.matches;
  quieto.addEventListener('change', () => { pausa.hidden = quieto.matches; automatico(!quieto.matches); });
  pausa.addEventListener('click', () => { automatico(!solo); if (solo) { clearTimeout(reloj); pasa(1); cuenta(); } });
  ['pointerenter', 'pointerleave', 'focusin', 'focusout'].forEach(t => mesa.addEventListener(t, () => setTimeout(cuenta)));
  document.addEventListener('visibilitychange', cuenta);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; cuenta(); }, { threshold: .35 }).observe(portada);
  new IntersectionObserver(([e]) => { cabecera.classList.toggle('sobre', e.isIntersecting); tinte(); }, { rootMargin: '-72px 0px 0px 0px' }).observe(portada);
  const alto = () => cabecera.classList.toggle('baja', scrollY > 24);
  addEventListener('scroll', alto, { passive: true }); alto();
  addEventListener('load', () => (window.requestIdleCallback || setTimeout)(() => fuentes.forEach(grande)));

  /* Arrastrar el plato grande hacia los lados */
  let toma = null, movio = false;
  mesa.addEventListener('pointerdown', e => {
    const f = e.target.closest('.fuente'); movio = false;
    if (!f || f !== actual || e.button) return;
    toma = { f, x: e.clientX, id: e.pointerId, t: e.timeStamp };
  });
  mesa.addEventListener('pointermove', e => {
    if (!toma || e.pointerId !== toma.id) return;
    const dx = e.clientX - toma.x;
    if (!movio) { if (Math.abs(dx) < 7) return; movio = true; toma.f.setPointerCapture(toma.id); mesa.classList.add('lista'); toma.f.classList.add('arrastra'); automatico(false); }
    toma.f.style.setProperty('--dx', dx);
  });
  const suelta = e => {
    if (!toma || e.pointerId !== toma.id) return;
    const { f, x, t } = toma, dx = e.clientX - x; toma = null;
    f.classList.remove('arrastra'); f.style.setProperty('--dx', 0);
    if (e.type === 'pointerup' && movio && (Math.abs(dx) > 90 || (Math.abs(dx) > 30 && Math.abs(dx) / (e.timeStamp - t) > .45))) pasa(dx < 0 ? 1 : -1, true);
  };
  mesa.addEventListener('pointerup', suelta); mesa.addEventListener('pointercancel', suelta);
  mesa.addEventListener('click', e => {
    const f = e.target.closest('.fuente'); if (!f) return;
    if (movio) { movio = false; return; }
    automatico(false);
    f === actual ? abre($('#p-' + f.dataset.id), f) : elige(f, true);
  });
  mesa.addEventListener('keydown', e => {
    const n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!n) return;
    e.preventDefault(); automatico(false); pasa(n, true); actual.focus({ preventScroll: true });
  });

  /* La mesa se inclina un poco hacia el cursor */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mx = 0, my = 0, x = 0, y = 0, va = 0;
    const paso = () => { x += (mx - x) * .09; y += (my - y) * .09; mesa.style.setProperty('--px', x.toFixed(4)); mesa.style.setProperty('--py', y.toFixed(4)); va = Math.abs(mx - x) + Math.abs(my - y) > .002 ? requestAnimationFrame(paso) : 0; };
    const mira = (a, b) => { if (quieto.matches) return; mx = a; my = b; va ||= requestAnimationFrame(paso); };
    portada.addEventListener('pointermove', e => mira(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1));
    portada.addEventListener('pointerleave', () => mira(0, 0));
  }

  /* Carta: color y pestaña de la parte que se está mirando */
  const carta = $('.carta'), pestanas = $('.pestanas');
  const senala = () => { const a = $('[aria-current]', pestanas); pestanas.style.setProperty('--pl', a.offsetLeft + 'px'); pestanas.style.setProperty('--pw', a.offsetWidth + 'px'); };
  const parte = g => { carta.dataset.tono = g.dataset.tono; $$('a', pestanas).forEach(a => a.hash === '#' + g.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); senala(); };
  const mirada = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) parte(e.target); }), { rootMargin: '-48% 0px -48% 0px' });
  $$('.grupo').forEach(g => mirada.observe(g));
  senala(); document.fonts.ready.then(senala); addEventListener('resize', senala);

  /* Visor de platos */
  const visor = $('#visor'), foto = $('.visor-foto'); let enVisor = null;
  const suave = (cambio, viejo, nuevo) => {
    if (!document.startViewTransition || quieto.matches) { cambio(); return; }
    if (viejo) viejo.style.viewTransitionName = 'foto';
    const v = document.startViewTransition(() => { if (viejo) viejo.style.viewTransitionName = ''; cambio(); if (nuevo) nuevo.style.viewTransitionName = 'foto'; });
    v.ready.catch(() => {}); v.finished.finally(() => { if (nuevo) nuevo.style.viewTransitionName = ''; });
  };
  const llena = p => {
    enVisor = p; const i = $('img', p), con = $('#p-' + p.dataset.con);
    foto.src = i.getAttribute('src'); foto.alt = i.alt; visor.dataset.tema = p.dataset.tema;
    $('#visor-nombre').textContent = $('.plato-abre', p).textContent;
    $('.visor-precio').textContent = $('.precio', p).textContent; $('.visor-desc').textContent = $('.plato-desc', p).textContent;
    $('.visor-mas').textContent = p.dataset.mas; $('.visor-nota').textContent = $('.plato-nota', p).textContent;
    $('[data-visor=con]').textContent = $('.plato-abre', con).textContent; $('.visor-texto').scrollTop = 0;
  };
  const abre = p => { const i = $('img', p), r = i.getBoundingClientRect(), cerca = r.bottom > 0 && r.top < innerHeight; suave(() => { llena(p); visor.showModal(); $('#visor-nombre').focus(); }, cerca ? i : null, cerca ? foto : null); };
  const cierra = () => suave(() => visor.close());
  const vecino = n => { const l = $$('.plato:not([hidden])'); return l[(l.indexOf(enVisor) + n + l.length) % l.length]; };
  const cambia = p => suave(() => { llena(p); $('#visor-nombre').focus({ preventScroll: true }); });
  carta.addEventListener('click', e => { const b = e.target.closest('.plato-abre'); if (b) abre(b.closest('.plato')); });
  visor.addEventListener('click', e => {
    if (e.target === visor) return cierra();
    const b = e.target.closest('[data-visor]'); if (!b) return;
    const q = b.dataset.visor; q === 'cierra' ? cierra() : q === 'con' ? cambia($('#p-' + enVisor.dataset.con)) : (suave(() => llena(vecino(+q))));
  });
  visor.addEventListener('keydown', e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (n) { e.preventDefault(); suave(() => llena(vecino(n))); } });

  /* Menú del día */
  const opciones = $('.opciones'), suma = () => {
    const [a, b] = $$(':checked', opciones);
    $('[data-cuenta]').textContent = `${a.dataset.nombre}, ${b.dataset.nombre} y chicha: S/\u00a030. Por separado cuestan S/\u00a0${+a.dataset.precio + +b.dataset.precio + 10}.`;
  };
  opciones.addEventListener('change', suma); suma();

  /* Filtros de la carta */
  const filtra = f => {
    let n = 0;
    $$('[data-filtro]').forEach(b => b.setAttribute('aria-pressed', b.dataset.filtro === f));
    $$('.plato').forEach(p => { p.hidden = f !== 'todo' && p.dataset[f] === 'si'; if (!p.hidden) n++; });
    $$('.grupo').forEach(g => { g.hidden = !$('.plato:not([hidden])', g); });
    $('main').classList.toggle('filtrada', f !== 'todo');
    $('[data-filtro-estado]').textContent = f === 'todo' ? `Se ven los ${n} platos.` : `Se ven ${n} platos.`;
  };
  $$('[data-filtro]').forEach(b => b.addEventListener('click', () => {
    if (b.getAttribute('aria-pressed') === 'true') return;
    document.startViewTransition && !quieto.matches ? document.startViewTransition(() => filtra(b.dataset.filtro)) : filtra(b.dataset.filtro);
  }));

  /* Abierto o cerrado, según la hora de Perú */
  const ABRE = 420, CIERRA = 1320;
  const ahora = () => {
    const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Lima', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()).split(':').map(Number);
    const t = h % 24 * 60 + m, si = t >= ABRE && t < CIERRA;
    $$('[data-estado]').forEach(p => { p.dataset.abierto = si ? 'si' : 'no'; p.textContent = si ? 'Abierto ahora, hasta las 22:00' : 'Cerrado ahora. Abre a las 7:00'; });
    $$('[data-de]').forEach(f => f.classList.toggle('ahora', t >= +f.dataset.de && t < +f.dataset.a));
  };
  ahora(); setInterval(ahora, 60000);
})();
