const $ = id => document.getElementById(id);
const partida = 'Losa de concreto · Nivel 02';
const residente = 'Enrique Saucedo Ruiz';
const fechaBase = '2026-10-20';
const datos = {pedidos: [], avances: [], incidencias: []};
let pagina = 'inicio';
let pestana = 'obra';
let ruta = [];
let pedido, avance, incidencia;
let pedidoActual, reporte, incidenciaActual;
let corrigeAvance = false;
let estadoEnvio = '';

function iniciarDatos() {
  datos.pedidos = [];
  datos.incidencias = [];
  datos.avances = [{
    codigo:'AV-0019', fecha:'2026-10-19',
    versiones:[{pct:40, tarea:'Preparación de losa del nivel 02', observacion:'Sin observaciones', motivo:''}]
  }];
}
function numero(codigo, valor) { return codigo + '-' + String(valor).padStart(4, '0'); }
function fecha(valor) {
  if (!valor) return 'Seleccionar fecha';
  return new Intl.DateTimeFormat('es-PE', {weekday:'long',day:'numeric',month:'short',year:'numeric'}).format(new Date(valor+'T12:00:00'));
}
function ordenar() { return [...datos.avances].sort((a,b)=>b.fecha.localeCompare(a.fecha)); }
function vigente(registro) { return registro.versiones.at(-1); }
function porcentaje(n) { return n == null ? 'Ingresar porcentaje' : n.toLocaleString('es-PE',{maximumFractionDigits:10})+' %'; }
function enlazar(valores) {
  for (const campo of document.querySelectorAll('#'+pagina+' [data-valor]')) {
    campo.textContent = valores[campo.dataset.valor] ?? '';
  }
}
function ficha(contenedor, etiqueta, valor, accion) {
  const elemento = document.createElement(accion ? 'button':'div');
  elemento.className = 'dato';
  const leyenda = document.createElement('small');
  leyenda.textContent = etiqueta;
  const texto = document.createElement('strong');
  texto.textContent = valor;
  elemento.append(leyenda,texto);
  if (accion) {
    elemento.dataset.accion = accion;
    elemento.classList.add('enlace');
  }
  $(contenedor).append(elemento);
}
function detalles(id, filas) {
  $(id).replaceChildren();
  for (const fila of filas) ficha(id,...fila);
}
function error(texto) { $('error').textContent = texto; }
function dibujar() {
  pestana = $(pagina).dataset.area || "obra";
  for (const seccion of document.querySelectorAll('main>section')) seccion.hidden = seccion.id !== pagina;
  const dentro = !['inicio','sinObra'].includes(pagina);
  document.querySelector('nav').hidden = !dentro;
  $('volver').hidden = !ruta.length || !dentro;
  $('salir').hidden = pagina==='inicio';
  for (const boton of document.querySelectorAll('[data-tab]')) {
    if (boton.dataset.tab === pestana) boton.setAttribute('aria-current','page');
    else boton.removeAttribute('aria-current');
  }
  const ultimo = ordenar()[0];
  const valores = {
    ultimo:porcentaje(vigente(ultimo).pct), dia:fecha(ultimo.fecha), actividad:vigente(ultimo).tarea,
    tituloPedido:pedido?.edita?'Corregir pedido':'Nueva solicitud',
    material:pedido?.material || 'Seleccionar insumo', cantidad:pedido?.cantidad ? pedido.cantidad+' bolsas':'Ingresar cantidad',
    prioridad:pedido?.prioridad || 'Seleccionar prioridad', fechaPedido:fecha(pedido?.fecha),
    codigoPedido:pedidoActual?.codigo, estadoEnvio, notaEnvio:{'En proceso':'Pedido en preparación.','En tránsito':'Vehículo en ruta hacia el acceso principal.','Entregado':'Entrega confirmada en obra.'}[estadoEnvio],
    tarea:avance?.tarea || 'Seleccionar actividad', porcentaje:porcentaje(avance?.pct), observacion:avance?.observacion || 'Sin observaciones',
    motivo:avance?.motivo || 'Seleccionar motivo', jornada:fecha(avance?.fecha)+' · '+partida,
    identificador:reporte ? reporte.codigo+' · '+fecha(reporte.fecha):'', vigente:reporte && porcentaje(vigente(reporte).pct),
    tituloRevision:corrigeAvance?'Revisar corrección':'Revisar avance',
    ubicacion:incidencia?.ubicacion || 'Seleccionar ubicación', descripcion:incidencia?.descripcion || 'Escribir descripción',
    vinculo:incidencia?.vinculo || 'Sin vincular', foto:incidencia?.foto?'Foto de obra adjunta':'Sin fotografía', codigoInc:incidenciaActual?.codigo
  };
  if (avance) {
    const anterior = ordenar().find(r=>r.fecha<avance.fecha);
    valores.referencia = anterior ? porcentaje(vigente(anterior).pct)+' · '+fecha(anterior.fecha):'Primera jornada';
  }
  enlazar(valores);
  if (pagina==='fichaEnvio') detalles('datosEnvio',[
    ['Estado',estadoEnvio],['Material','Cemento Portland tipo I'],['Cantidad vigente','70 bolsas'],
    ['Fecha requerida','22 oct 2026'],['Prioridad','Crítica']
  ]);
  if (pagina==='histEnvio') detalles('historialEnvio',[
    ['Estado actual',estadoEnvio],['Corrección · 20 oct','80 → 70 bolsas'],['Registro · 19 oct','80 bolsas solicitadas']
  ]);
  if (pagina==='pedidos') detalles('listaPedidos',datos.pedidos.length ? datos.pedidos.map((p,i)=>[p.codigo,p.material+' · '+vigente(p).cantidad+' bolsas','pedido:'+i]).reverse():[['Pedidos de la obra','Sin pedidos registrados']]);
  if (pagina==='pedidoRevision') {
    const filas=[['Partida',partida],['Material',pedido.material],['Cantidad',pedido.cantidad+' bolsas'],['Fecha requerida',fecha(pedido.fecha)],['Prioridad',pedido.prioridad]];
    if(pedido.edita) filas.unshift(['Cantidad anterior',vigente(pedidoActual).cantidad+' bolsas'],['Fecha anterior',fecha(vigente(pedidoActual).fecha)]);
    detalles('resumenPedido',filas);
    document.querySelector('[data-accion="confirmarPedido"]').textContent=pedido.edita?'Confirmar corrección':'Confirmar solicitud';
  }
  if (pagina==='pedidoDetalle') {
    const v=vigente(pedidoActual);
    detalles('datosPedido',[['Estado','Pendiente'],['Material',pedidoActual.material],['Cantidad vigente',v.cantidad+' bolsas'],['Fecha requerida',fecha(v.fecha)],['Prioridad',pedidoActual.prioridad]]);
  }
  if (pagina==='histPedido') detalles('versionesPedido',pedidoActual.versiones.map((v,i)=>[i?'Corrección '+i:'Registro original',v.cantidad+' bolsas · '+fecha(v.fecha)]).reverse());
  if (pagina==='histAvances') detalles('listaAvances',ordenar().map(r=>[r.codigo+' · '+fecha(r.fecha),porcentaje(vigente(r).pct)+' · '+(r.versiones.length===1?'Versión original':'Corregido'),'reporte:'+r.codigo]));
  if (pagina==='revisionAvance' || pagina==='reporte') {
    const v=pagina==='reporte'?vigente(reporte):avance;
    const filas=[['Actividad ejecutada',v.tarea],['Avance acumulado',porcentaje(v.pct)],['Observación técnica',v.observacion]];
    if(v.motivo) filas.push(['Motivo de la corrección',v.motivo]);
    if(pagina==='revisionAvance'&&corrigeAvance) filas.unshift(['Avance registrado',porcentaje(vigente(reporte).pct)]);
    detalles(pagina==='reporte'?'datosReporte':'datosRevision',filas);
    document.querySelector('[data-accion="confirmarAvance"]').textContent=corrigeAvance?'Confirmar corrección':'Confirmar registro';
  }
  if(pagina==='versiones') detalles('cambios',reporte.versiones.map((v,i)=>[i?'Corrección '+i:'Versión original',porcentaje(v.pct)+(v.motivo?' · '+v.motivo:'')]).reverse());
  if(pagina==='incidencias') detalles('listaInc',datos.incidencias.length?datos.incidencias.map((r,i)=>[r.codigo+' · '+fecha(r.fecha),r.ubicacion,'inc:'+i]).reverse():[['Incidencias de la obra','Sin incidencias registradas']]);
  if(pagina==='revisionInc'||pagina==='incDetalle') {
    const r=pagina==='incDetalle'?incidenciaActual:incidencia;
    const panel=pagina==='incDetalle'?'datosInc':'resumenInc';
    detalles(panel,[['Fecha',fecha(r.fecha)],['Obra','Edificio Los Olivos'],['Responsable',residente],['Ubicación',r.ubicacion],['Descripción',r.descripcion],['Partida',r.vinculo],['Evidencia',r.foto?'Fotografía adjunta':'Sin fotografía']]);
    if(r.foto){const imagen=new Image();imagen.src=r.foto;imagen.alt='Evidencia de la incidencia';imagen.className='obra';$(panel).append(imagen);}
  }
  error('');
  const titulo=$(pagina).querySelector('h1');
  document.title=titulo.textContent+' · CSIALSA';
  titulo.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function ir(destino) {
  ruta.push(pagina);
  pagina=destino;
  dibujar();
}
function volver() {
  pagina=ruta.pop() || 'obra';
  dibujar();
}
function cerrarFormulario(detalle, inicio) {
  // El regreso tras confirmar abre el reporte o listado, sin reenviar el formulario.
  const pos=ruta.lastIndexOf(inicio);
  ruta=pos>=0?ruta.slice(0,pos+1):[inicio];
  if(inicio===detalle) ruta.pop();
  pagina=detalle;
  dibujar();
}
function salir() {
  for(const r of datos.incidencias) if(r.foto?.startsWith('blob:')) URL.revokeObjectURL(r.foto);
  iniciarDatos();
  ruta=[];pagina='inicio';pestana='obra';
  pedido=avance=incidencia=pedidoActual=reporte=incidenciaActual=null;
  dibujar();
}
function siguienteDia() {
  const d=new Date(ordenar()[0].fecha+'T12:00:00Z');
  d.setUTCDate(d.getUTCDate()+1);
  return d.toISOString().slice(0,10);
}
function accion(clave) {
  const [tipo,valor]=clave.split(':');
  switch(tipo){
    case 'salir': return salir();
    case 'entrar': pagina=document.querySelector('[name=caso]:checked').value==='asignada'?'obra':'sinObra';ruta=[];return dibujar();
    case 'nuevoPedido':
      pedido={material:'',cantidad:null,fecha:'2026-10-22',prioridad:'Crítica'};return ir('pedidoForm');
    case 'catalogo': $('buscar').value='';$('buscar').dispatchEvent(new Event('input'));return ir(tipo);
    case 'cemento': pedido.material='Cemento Portland tipo I';return volver();
    case 'bolsas': $('otraCantidad').value=pedido.cantidad??'';return ir(tipo);
    case 'guardarCantidad':
      if(!$('otraCantidad').reportValidity())return;
      if(!Number.isSafeInteger($('otraCantidad').valueAsNumber))return error('Ingresa una cantidad entera de bolsas.');
      pedido.cantidad=$('otraCantidad').valueAsNumber;return volver();
    case 'cantidad':pedido.cantidad=Number(valor);return volver();
    case 'fechaPedido':$('fechaEntrega').value=pedido.fecha;return ir(tipo);
    case 'guardarFecha':if(!$('fechaEntrega').reportValidity())return;pedido.fecha=$('fechaEntrega').value;return volver();
    case 'prioridad':if(!valor)return ir(tipo);pedido.prioridad=valor;return volver();
    case 'revisarPedido':
      if(!pedido.material||!pedido.cantidad)return error('Selecciona el insumo e indica la cantidad requerida.');
      if(pedido.edita && pedido.cantidad===vigente(pedidoActual).cantidad && pedido.fecha===vigente(pedidoActual).fecha && pedido.prioridad===pedidoActual.prioridad)return error('Modifica la cantidad, la fecha o la prioridad.');
      return ir('pedidoRevision');
    case 'confirmarPedido':
      if(!pedido.edita){pedidoActual={codigo:numero('SOL',248+datos.pedidos.length),material:pedido.material,versiones:[]};datos.pedidos.push(pedidoActual);}
      pedidoActual.prioridad=pedido.prioridad;
      pedidoActual.versiones.push({cantidad:pedido.cantidad,fecha:pedido.fecha,prioridad:pedido.prioridad});
      return cerrarFormulario('pedidoDetalle','pedidos');
    case 'pedido':pedidoActual=datos.pedidos[Number(valor)];return ir('pedidoDetalle');
    case 'editarPedido':pedido={...vigente(pedidoActual),material:pedidoActual.material,edita:true};return ir('pedidoForm');
    case 'envio':
      estadoEnvio=valor;
      if(ruta.at(-1)==='fichaEnvio') return volver();
      return ir('fichaEnvio');
    case 'seguimiento':return ir('envio');
    case 'ultimo':reporte=ordenar()[0];return ir('reporte');
    case 'reporte':reporte=datos.avances.find(r=>r.codigo===valor);return ir('reporte');
    case 'jornada':$('fechaAvance').value=siguienteDia();return ir(tipo);
    case 'elegirJornada':{
      if(!$('fechaAvance').reportValidity())return;
      const dia=$('fechaAvance').value;
      const existe=datos.avances.find(r=>r.fecha===dia);
      if(existe){reporte=existe;return ir('reporte');}
      corrigeAvance=false;avance={fecha:dia,tarea:'',pct:null,observacion:'Sin observaciones',motivo:''};return ir('avanceForm');
    }
    case 'tarea':if(!valor)return ir(tipo);avance.tarea=valor;return volver();
    case 'porcentaje':$('otroPct').value=avance.pct??'';return ir(tipo);
    case 'guardarPct':if(!$('otroPct').reportValidity())return;avance.pct=$('otroPct').valueAsNumber;return volver();
    case 'pct':avance.pct=Number(valor);return volver();
    case 'observacion':$('textoObs').value=avance.observacion==='Sin observaciones'?'':avance.observacion;return ir(tipo);
    case 'guardarObs':if(!$('textoObs').value.trim())return error('Escribe la observación o selecciona «Sin observaciones».');
      avance.observacion=$('textoObs').value.trim();return volver();
    case 'sinObs':avance.observacion='Sin observaciones';return volver();
    case 'editarAvance':corrigeAvance=true;avance={...vigente(reporte),pct:null,fecha:reporte.fecha,motivo:''};return ir('correccion');
    case 'motivo':if(!valor){$('textoMotivo').value=avance.motivo;return ir(tipo);}avance.motivo=valor;return volver();
    case 'guardarMotivo':if(!$('textoMotivo').value.trim())return error('Escribe el motivo del cambio.');avance.motivo=$('textoMotivo').value.trim();return volver();
    case 'revisarAvance':
      if(avance.pct===null)return error('Indica el avance físico acumulado.');
      if(!avance.tarea)return error('Selecciona la actividad ejecutada.');
      if(corrigeAvance && avance.pct===vigente(reporte).pct)return error('El porcentaje coincide con el registrado.');
      if(corrigeAvance && !avance.motivo)return error('Selecciona o escribe el motivo.');
      return ir('revisionAvance');
    case 'confirmarAvance':
      if(!corrigeAvance){reporte={codigo:numero('AV',19+datos.avances.length),fecha:avance.fecha,versiones:[]};datos.avances.push(reporte);}
      reporte.versiones.push({...avance});return cerrarFormulario('reporte',corrigeAvance?'reporte':'avances');
    case 'nuevaInc':incidencia={fecha:fechaBase,ubicacion:'',descripcion:'',vinculo:'Sin vincular',foto:''};$('fechaInc').value=fechaBase;return ir('incForm');
    case 'lugar':incidencia.ubicacion='Nivel 02 · Borde de losa, sector '+valor;return volver();
    case 'descripcion':$('textoInc').value=incidencia.descripcion;return ir(tipo);
    case 'guardarDesc':if(!$('textoInc').value.trim())return error('Escribe qué ocurrió.');incidencia.descripcion=$('textoInc').value.trim();return volver();
    case 'vincular':case 'desvincular':incidencia.vinculo=tipo==='vincular'?partida:'Sin vincular';return volver();
    case 'evidencia':$('archivo').value='';return ir(tipo);
    case 'sinFoto':case 'fotoEjemplo':incidencia.foto=tipo==='sinFoto'?'':'img/obra.jpg';return volver();
    case 'revisarInc':
      if(!$('fechaInc').reportValidity())return;
      incidencia.fecha=$('fechaInc').value;
      if(!incidencia.ubicacion||!incidencia.descripcion)return error('Completa la ubicación y la descripción.');
      return ir('revisionInc');
    case 'confirmarInc':
      incidenciaActual={...incidencia,codigo:numero('INC',30+datos.incidencias.length)};datos.incidencias.push(incidenciaActual);return cerrarFormulario('incDetalle','incidencias');
    case 'inc':incidenciaActual=datos.incidencias[Number(valor)];return ir('incDetalle');
    default: return ir(tipo);
  }
}
document.querySelector('main').addEventListener('click', e=>{
  const boton=e.target.closest('[data-accion]');
  if(boton)accion(boton.dataset.accion);
});
document.querySelector('nav').addEventListener('click', e=>{
  const boton=e.target.closest('[data-tab]');
  if(!boton)return;
  if (pagina===boton.dataset.tab) return;
  const destino=boton.dataset.tab;
  const anterior=ruta.lastIndexOf(destino);
  if(destino==='obra') ruta=[];
  else if(anterior>=0) ruta=ruta.slice(0,anterior);
  else ruta.push(pagina);
  pagina=destino;
  dibujar();
});
$('salir').onclick=salir;
$('volver').onclick=volver;
$('buscar').oninput=()=>{
  const coincide=('mat-001 cemento portland tipo i bolsa').includes($('buscar').value.trim().toLowerCase());
  document.querySelector('[data-accion=cemento]').hidden=!coincide;
  $('sinResultado').hidden=coincide;
};
$('archivo').onchange=()=>{
  const foto=$('archivo').files[0];
  if(!foto)return;
  if(!foto.type.startsWith('image/'))return error('Selecciona un archivo de imagen.');
  incidencia.foto=URL.createObjectURL(foto);volver();
};
iniciarDatos();
dibujar();
