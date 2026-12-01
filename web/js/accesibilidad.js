const panel = document.getElementById('ajustes');
const base = {intensidad:100, contraste:100, letra:100, cursor:1, saturacion:100, oscuro:false};
let preferencias = {...base};
try { Object.assign(preferencias, JSON.parse(localStorage.getItem('csialsa-preferencias'))); } catch {}
let perfilAbierto = 'perfiles';

function abrirPerfil(id) {
  perfilAbierto = id;
  for (const seccion of panel.querySelectorAll('section')) seccion.hidden = seccion.id !== id;
  document.getElementById('volver-perfiles').hidden = id === 'perfiles';
  document.getElementById('titulo-ajustes').textContent = {perfiles:'Perfiles de accesibilidad', colores:'Daltonismo', vision:'Visión baja'}[id];
  document.getElementById('aviso').textContent = '';
  if (panel.open) (id === 'perfiles' ? panel.querySelector('[data-perfil]') : document.getElementById('volver-perfiles')).focus();
}

function aplicar() {
  const raiz = document.documentElement;
  raiz.classList.toggle('oscuro', preferencias.oscuro);
  raiz.style.fontSize = preferencias.letra + '%';
  document.getElementById('aplicacion').style.filter = 'saturate(' + (preferencias.intensidad * preferencias.saturacion / 10000) + ') contrast(' + preferencias.contraste + '%)';
  const tam = preferencias.cursor * 16;
  const dibujo = '<svg xmlns="http://www.w3.org/2000/svg" width="'+tam+'" height="'+tam+'" viewBox="0 0 32 32"><path d="M4 2v25l7-7 5 10 5-3-5-9h10z" fill="#17212c" stroke="white" stroke-width="2"/></svg>';
  raiz.classList.toggle('cursor-grande', preferencias.cursor > 1);
  raiz.style.setProperty('--cursor', 'url("data:image/svg+xml,'+encodeURIComponent(dibujo)+'") 2 2, auto');
  for (const [id, valor] of Object.entries(preferencias)) {
    const control = document.getElementById(id);
    if (!control) continue;
    if (id === 'oscuro') control.checked = valor;
    else control.value = valor;
    const salida = panel.querySelector('output[for="'+id+'"]');
    if (salida) salida.value = id === 'cursor' ? ['Normal','Grande','Extra grande'][valor-1] : valor+' %';
  }
  document.getElementById('icono-modo').textContent = preferencias.oscuro ? '☾' : '☀';
  try {localStorage.setItem('csialsa-preferencias', JSON.stringify(preferencias));} catch {}
}
panel.addEventListener('input', function(e) {
  const campo = e.target;
  if (!(campo.id in base)) return;
  preferencias[campo.id] = campo.id === 'oscuro' ? campo.checked : Number(campo.value);
  aplicar();
});
document.getElementById('abrir-ajustes').onclick = function() { abrirPerfil('perfiles'); panel.showModal(); };
document.getElementById('cerrar-ajustes').onclick = () => panel.close();
document.getElementById('volver-perfiles').onclick = () => abrirPerfil('perfiles');
for (const boton of panel.querySelectorAll('[data-perfil]')) boton.onclick = () => abrirPerfil(boton.dataset.perfil);
document.getElementById('restablecer').onclick = function() {
  const campos = perfilAbierto === 'vision' ? ['letra','cursor','saturacion'] : perfilAbierto === 'colores' ? ['intensidad','contraste'] : Object.keys(base);
  for (const id of campos) preferencias[id] = base[id];
  aplicar();
  document.getElementById('aviso').textContent = 'Ajustes restablecidos.';
};
document.getElementById('predeterminados').onclick = function() { preferencias = {...base}; aplicar(); panel.close(); };
aplicar();
