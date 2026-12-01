const session = { ...initial };
let currentKey = 'login';
let screen = document.getElementById('login');

function mostrar(id) {
  screen.hidden = true;
  screen = document.getElementById(id);
  currentKey = id;
  screen.hidden = false;
  const perfil = screen.dataset.role;
  document.getElementById('portada').hidden = Boolean(perfil);
  document.getElementById('oficina').hidden = !perfil;

  if (perfil) {
    const menu = document.querySelector('nav[data-role="' + perfil + '"]');
    for (const nav of document.querySelectorAll('nav')) nav.hidden = nav !== menu;
    const ruta = screen.dataset.ruta;
    const contextual = perfil === 'l' && /^(d|c|pick|other)\d/.test(id);
    const seccion = contextual ? session.orderCrumb : ruta;
    const pedido = id.match(/^(?:d|c|pick|other)([01])[0-3]$/);
    const numero = pedido && (pedido[1] === '0' ? 'SOL-0248' : 'SOL-0247');
    document.getElementById('ruta').textContent = contextual ? seccion + ' / ' + numero + (id.startsWith('d') ? '' : ' / ' + screen.querySelector('h1').textContent) : ruta;
    let activo = seccion.split('/')[1]?.trim();
    if (id === 'lcQueue') activo = 'Pedidos corregidos';
    for (const boton of menu.querySelectorAll('button')) {
      boton.classList.toggle('activo', boton.textContent.trim() === activo);
      if (boton.classList.contains('activo')) boton.setAttribute('aria-current', 'page');
      else boton.removeAttribute('aria-current');
    }
    document.getElementById('persona').textContent = {g:'Cristian Marin',l:'Fany Marin',a:'Melissa Cabrera'}[perfil];
    document.getElementById('rol').textContent = roles[perfil][1];
    document.getElementById('iniciales').textContent = roles[perfil][2];
  }
  for (const campo of screen.querySelectorAll('[data-value]')) campo.textContent = session[campo.dataset.value];
  const formulario = screen.querySelector('form');
  if (formulario) {
    formulario.reset();
    formulario.querySelector('.error').textContent = '';
  }
  const nota = screen.querySelector('textarea');
  if (nota) nota.value = session.draft;
  const titulo = screen.querySelector('h1,h2');
  document.title = titulo.textContent + ' · CSIALSA';
  titulo.tabIndex = -1;
  titulo.focus({preventScroll:true});
  window.scrollTo(0,0);
}

document.getElementById('aplicacion').addEventListener('click', function(evento) {
  const boton = evento.target.closest('[data-to]');
  if (!boton) return;
  const destino = boton.dataset.to;
  if (destino === 'login') return mostrar('login');
  const ruta = rutas[currentKey][destino];
  if (!ruta) return;
  const nota = screen.querySelector('textarea');
  if (nota && destino.endsWith(':custom')) {
    nota.setCustomValidity(nota.value.trim() ? '' : 'Escribe una observación.');
    if (!nota.reportValidity()) return;
  }
  for (const [campo, valor] of Object.entries(ruta.changes)) {
    if (valor === '__NOTA__') session[campo] = nota.value.trim();
    else session[campo] = valor && valor.copy ? session[valor.copy] : valor;
  }
  mostrar(ruta.cases[session[ruta.key]] || ruta.fallback);
});

document.getElementById('portada').addEventListener('submit', function(evento) {
  evento.preventDefault();
  const perfil = currentKey[4];
  const formulario = evento.target;
  if (formulario.querySelector('.correo').value.trim().toLowerCase() !== accounts[perfil] + '@csialsa.example' || formulario.querySelector('.clave').value !== password) {
    formulario.querySelector('.error').textContent = 'Revisa el correo y la contraseña.';
    return;
  }
  mostrar(perfil === 'a' ? 'a' + session.a : perfil + '0');
});
