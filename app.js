/* ===== LA CARTA SECRETA: motor de scroll ===== */
(() => {
  const $ = s => document.querySelector(s);
  const historia = $('#historia'), pantalla = $('#pantalla'), mundo = $('#mundo');
  const carta = $('#carta'), fin = $('#fin'), narrador = $('#narrador');
  const barra = $('#barra'), pista = $('#pista'), saltar = $('#saltar');

  const el = {};
  document.querySelectorAll('[data-id]').forEach(n => el[n.dataset.id] = n);

  /* ---------- Utilidades ---------- */
  const limitar = v => Math.max(0, Math.min(1, v));
  // Convierte el tramo a..b de t en un valor suave de 0 a 1
  const tramo = (t, a, b) => { const x = limitar((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const mezcla = (a, b, k) => a + (b - a) * k;
  // Visible entre a y b, con aparición y salida suaves
  const entre = (t, a, b) => tramo(t, a, a + .06) * (1 - tramo(t, b - .06, b));
  const paso = (t, n) => -Math.abs(Math.sin(t * Math.PI * n)) * 12; // saltitos al caminar

  // Coloca un actor: (x, y) es el centro de sus pies
  function poner(id, x, y, o = 1, s = 1, r = 0) {
    const n = el[id];
    n.style.opacity = o;
    n.style.transform =
      `translate3d(${x - n.offsetWidth / 2}px, ${y - n.offsetHeight}px, 0) rotate(${r}deg) scale(${s})`;
  }

  function capa(nodo, o) {
    nodo.style.opacity = o;
    nodo.style.visibility = o > .01 ? 'visible' : 'hidden';
  }

  /* ---------- Coreografía ---------- */
  // dur = cuántas "pantallas" de scroll dura cada escena
  const escenas = [
    { id: 'e1', dur: 2, texto: 'En su casita, Nina escribe una carta muy secreta.', f(t) {
      poner('nina1', 180, 425);
      const cierre = tramo(t, .45, .6);
      poner('papel', 180, 405, 1 - cierre, 1 - cierre * .5);
      [...el.papel.children].forEach((l, i) =>
        l.style.transform = `scaleX(${tramo(t, .05 + i * .09, .14 + i * .09)})`);
      poner('sobre1', 180, 405, cierre, 1.6);
      poner('candado', 180, mezcla(250, 390, tramo(t, .62, .75)), tramo(t, .62, .68), 1.2);
      poner('globo1', 180, mezcla(230, 180, tramo(t, .72, .85)), tramo(t, .72, .82));
    }},

    { id: 'e2', dur: 2.5, texto: 'Sale de casa, saluda a sus amigos y camina hacia la frontera.', f(t) {
      const cam = tramo(t, .45, 1) * 360; // la cámara avanza
      poner('casa2', 90 - cam, 480);
      const x = mezcla(90, 180, tramo(t, .05, .3));
      const andando = (t > .05 && t < .3) || t > .45;
      poner('nina2', x, 530 + (andando ? paso(t, 18) : 0), tramo(t, .02, .1), mezcla(.7, 1, tramo(t, .02, .25)));
      const salto = entre(t, .25, .5) * paso(t, 24);
      poner('rana2', 390 - cam * .35 - tramo(t, .1, .3) * 70, 495 + salto);
      poner('erizo2', 440 - cam * .35 - tramo(t, .15, .35) * 70, 540 + salto);
      poner('globo2', 180, 370, entre(t, .25, .52));
      poner('letrero', 650 - cam, 490);
    }},

    { id: 'e3', dur: 2.5, texto: 'En la frontera, le confía la carta a Bruno. Alguien observa escondido…', f(t) {
      const llega = tramo(t, 0, .25);
      poner('nina3', mezcla(-60, 115, llega), 540 + (llega < 1 ? paso(t, 24) : 0));
      const bruno = tramo(t, .1, .35);
      poner('bruno3', mezcla(430, 245, bruno), 540 + (bruno < 1 ? paso(t, 20) : 0));
      const k = tramo(t, .5, .75);
      poner('sobre3', mezcla(140, 220, k), 485 - Math.sin(k * Math.PI) * 80, tramo(t, .38, .45));
      poner('globo3', 130, 370, entre(t, .42, .75));
      const asoma = tramo(t, .6, .85);
      poner('ramiro3', mezcla(315, 262, asoma), 405, asoma, .8, -10 * asoma);
      poner('pino3', 318, 415);
    }},

    { id: 'e4', dur: 2.5, texto: 'Bruno vuelve a casa y saluda a sus amigos por el camino.', f(t) {
      // Se detiene un momento (t .35 a .55) para saludar
      const cam = tramo(t, 0, .35) * 220 + tramo(t, .55, .95) * 330;
      const quieto = t > .35 && t < .55;
      const y = 530 + (quieto ? 0 : paso(t, 22));
      const entra = tramo(t, .92, 1);
      poner('bruno4', mezcla(120, 150, entra), y, 1 - entra, 1 - entra * .3);
      poner('sobre4', mezcla(150, 170, entra), y - 40, 1 - entra);
      poner('pino4a', 300 - cam * .5, 480);
      poner('pino4b', 560 - cam * .5, 480);
      const salto = quieto ? paso(t, 30) : 0;
      poner('erizo4', 440 - cam, 500 + salto);
      poner('rana4', 505 - cam, 540 + salto);
      poner('globo4', 160, 370, entre(t, .35, .58));
      poner('casa4', 700 - cam, 490);
    }},

    { id: 'e5', dur: 2, texto: 'Al llegar, coloca la carta junto a los regalos.', f(t) {
      poner('arbol5', 255, 495);
      poner('regalos5', 235, 525);
      const x = mezcla(-60, 105, tramo(t, 0, .3));
      poner('bruno5', x, 540 + (t < .3 ? paso(t, 22) : 0));
      const k = tramo(t, .45, .72);
      poner('sobre5', mezcla(x + 30, 160, k), mezcla(485, 545, k) - Math.sin(k * Math.PI) * 70);
      poner('globo5', 120, 370, tramo(t, .72, .82));
    }},

    { id: 'e6', dur: 1.3, texto: '', f(t) {
      el.texto6.style.opacity = entre(t, .15, .95);
      el.texto6.style.transform = `translate3d(0, ${mezcla(40, -20, t)}px, 0)`;
    }},

    { id: 'e7', dur: 2.5, texto: 'Ramiro se disfraza de muñeco de nieve y baja en trineo con su amigo pingüino.', f(t) {
      const d = tramo(t, .15, .35);                  // se pone el disfraz
      const k = tramo(t, .5, 1);                     // baja la montaña
      const x = mezcla(105, 430, k), y = mezcla(325, 580, k), r = 36 * tramo(t, .45, .55);
      poner('trineo7', x, y + 8, 1, 1, r);
      poner('ramiro7', x - 20, y, 1, 1, r);
      poner('disfraz7', x - 20, mezcla(y - 200, y, d), d, 1, r);
      poner('pingu7', x + 48, y + 38 * (r / 36), 1, 1, r);
      poner('globo7', 160, 180, entre(t, .32, .6));
    }},

    { id: 'e8', dur: 2.5, texto: 'Cruza la frontera, encuentra la casa de Bruno y entra por la chimenea.', f(t) {
      const cam = tramo(t, 0, .45) * 300;
      poner('letrero8', 280 - cam, 505);
      poner('casa8', 520 - cam, 525);                // queda centrada en x = 220
      const anda = tramo(t, 0, .45);
      const salto = tramo(t, .52, .75);              // sube al techo
      const baja = tramo(t, .82, .98);               // entra por la chimenea
      const x = mezcla(mezcla(-60, 70, anda), 289, salto);
      const y = mezcla(540, 308, salto) - Math.sin(salto * Math.PI) * 130 + baja * 15
              + (anda < 1 ? paso(t, 20) : 0);
      const s = mezcla(1, .55, salto) * (1 - baja * .8);
      poner('ramiro8', x, y, 1 - baja, s);
      poner('disfraz8', x, y, 1 - baja, s);
      poner('pingu8', mezcla(-120, 60, anda), 550 + (anda < 1 ? paso(t, 26) : 0));
      poner('globo8', 190, 220, entre(t, .55, .85));
    }},

    { id: 'e9', dur: 3, texto: 'Junto al árbol, lo primero que ve es la carta…', f(t) {
      poner('arbol9', 265, 495);
      poner('regalos9', 245, 525);
      const sale = tramo(t, 0, .2), va = tramo(t, .2, .4), toma = tramo(t, .45, .55);
      const x = mezcla(65, 145, va);
      poner('ramiro9', x, mezcla(470, 545, sale) + (va > 0 && va < 1 ? paso(t, 30) : 0), sale, mezcla(.5, 1, sale));
      poner('sobre9', mezcla(195, x + 20, toma), mezcla(545, 485, toma), 1, 1 + toma * .3);
      poner('globo9', 150, 370, entre(t, .38, .62));
      ['feliz9', 'nina9', 'bruno9', 'c1', 'c2', 'c3', 'globo10'].forEach(id => el[id].style.opacity = 0);
    }},

    { id: 'e10', dur: 3, capa: 'e9', texto: 'Nina y Bruno aparecen con el abrazo más grande del bosque.', f(t) {
      poner('arbol9', 265, 495);
      poner('regalos9', 245, 525);
      const llega = tramo(t, .05, .35), feliz = tramo(t, .38, .48);
      poner('ramiro9', 180, 545, 1 - feliz);
      poner('feliz9', 180, 545 + (feliz === 1 ? paso(t, 12) : 0), feliz);
      poner('nina9', mezcla(-70, 117, llega), 550, 1, 1, 10 * feliz);
      poner('bruno9', mezcla(430, 243, llega), 550, 1, 1, -10 * feliz);
      poner('sobre9', 180, 520, 1 - llega);
      poner('globo9', 0, 0, 0);
      poner('globo10', 180, 350, tramo(t, .45, .55));
      [['c1', 100, 0], ['c2', 185, .08], ['c3', 265, .04]].forEach(([id, x, d]) => {
        const k = tramo(t, .45 + d, .8 + d);
        poner(id, x, mezcla(420, 170, k), Math.sin(k * Math.PI), 1 + k * .4);
      });
    }},

    { id: 'e11', dur: 3, texto: 'Y esa noche, los tres y su amigo pingüino compartieron la cena de Navidad.', f(t) {
      const k = tramo(t, .03, .3);                    // van llegando a la mesa
      poner('arbol11', 300, 420, 1, .9);
      poner('nina11', mezcla(-60, 55, k), 462, 1, 1.08);
      poner('ramiro11', 140, mezcla(700, 460, k), 1, 1.12);
      poner('bruno11', mezcla(430, 232, k), 462, 1, 1.08);
      poner('pingu11', mezcla(480, 314, tramo(t, .15, .4)), 435, 1, 1.25);
      poner('mesa11', 180, 550);
      poner('globo11', 180, mezcla(280, 250, tramo(t, .4, .5)), tramo(t, .4, .5));
      const c = tramo(t, .5, .8);
      poner('c4', 180, mezcla(230, 110, c), Math.sin(c * Math.PI), 1 + c);
    }}
  ];

  /* ---------- Medidas ---------- */
  const total = escenas.reduce((s, e) => s + e.dur, 0);
  let acumulado = 0;
  escenas.forEach(e => {
    e.ini = acumulado / total;
    acumulado += e.dur;
    e.fin = acumulado / total;
    e.nodo = $('#' + (e.capa || e.id));
  });
  const capas = [...document.querySelectorAll('.escena')];

  function medir() {
    const w = pantalla.clientWidth, h = pantalla.clientHeight;
    mundo.style.transform = `scale(${Math.min(w / 360, h / 640)})`;
    historia.style.height = (total + 1) * h + 'px';
  }
  const recorrido = () => historia.offsetHeight - pantalla.offsetHeight;
  const leer = () => limitar(-historia.getBoundingClientRect().top / recorrido());

  /* ---------- Dibujo de cada cuadro ---------- */
  function dibujar(p) {
    let i = escenas.findIndex(e => p < e.fin);
    if (i < 0) i = escenas.length - 1;
    const e = escenas[i];
    const t = limitar((p - e.ini) / (e.fin - e.ini));

    // La escena nueva entra subiendo; se funde a negro entre escenas
    const mismaAntes = i === 9, mismaDespues = i === 8;
    const entrada = i === 0 || mismaAntes ? 1 : tramo(t, 0, .08);
    const salida = i === escenas.length - 1 || mismaDespues ? 1 : 1 - tramo(t, .93, 1);

    capas.forEach(c => { if (c !== e.nodo) capa(c, 0); });
    capa(e.nodo, entrada * salida);
    e.nodo.style.transform = `translate3d(0, ${(1 - entrada) * 90 - (1 - salida) * 50}px, 0)`;
    e.f(t);

    // Carta: se abre al final de la escena 9 y se cierra al empezar la 10
    const abierta = i === 8 ? tramo(t, .62, .74) : i === 9 ? 1 - tramo(t, 0, .05) : 0;
    capa(carta, abierta);
    carta.firstElementChild.style.transform =
      `translate3d(0, ${(1 - abierta) * 120}px, 0) scale(${.7 + abierta * .3})`;

    // Fin: el libro se cierra
    const final = i === 10 ? tramo(t, .8, .95) : 0;
    capa(fin, final);
    fin.firstElementChild.style.transform = `perspective(900px) rotateY(${(1 - final) * -90}deg)`;

    narrador.textContent = e.texto;
    capa(narrador, e.texto && abierta < .1 && final < .1 ? 1 : 0);
    barra.style.transform = `scaleX(${p})`;
    pista.style.opacity = p > .985 ? 0 : 1;
    saltar.textContent = p > .98 ? '↺ Repetir' : 'Saltar ▸';
  }

  /* ---------- Bucle suave con requestAnimationFrame ---------- */
  let actual = 0, activo = false;
  function bucle() {
    const meta = leer();
    actual += (meta - actual) * .18;
    if (Math.abs(meta - actual) < .0002) actual = meta;
    dibujar(actual);
    if (actual !== meta) requestAnimationFrame(bucle);
    else activo = false;
  }
  function pedir() {
    if (!activo) { activo = true; requestAnimationFrame(bucle); }
  }

  function irA(p, suave = true) {
    const y = historia.offsetTop + p * recorrido();
    window.scrollTo({ top: y, behavior: suave ? 'smooth' : 'auto' });
  }

  // Saltar: va a un punto representativo de la siguiente escena
  saltar.addEventListener('click', () => {
    const p = leer();
    if (p > .98) { actual = 0; irA(0, false); return; }
    const puntos = escenas.map((e, i) => e.ini + (e.fin - e.ini) * (i === 8 ? .8 : .6));
    const sig = puntos.find(v => v > p + .005) ?? 1;
    actual = sig; // salto directo, sin recorrer todo
    irA(sig, false);
    pedir();
  });

  $('#cerrar').addEventListener('click', () => {
    const e = escenas[9];
    irA(e.ini + (e.fin - e.ini) * .6);
  });

  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', () => { medir(); pedir(); });
  medir();
  actual = leer();
  dibujar(actual);
})();