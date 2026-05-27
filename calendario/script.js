const nombreMesTitulo = document.getElementById('nombreMes');
const contenedorDias = document.getElementById('contenedorDias');
const listaHitosEl = document.getElementById('listaHitos');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

const nombresMeses = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const listaDeHitosLocal = [
  { dia: 11, mes: 10, descripcion: 'Evaluación Integradora Grupo A' },
  { dia: 12, mes: 10, descripcion: 'Evaluación Integradora Grupo B' },
  { dia: 18, mes: 10, descripcion: 'Recuperatorio Grupo A' },
  { dia: 19, mes: 10, descripcion: 'Recuperatorio Grupo B' },
  { dia: 20, mes: 8, descripcion: 'Entrega Carrito de Compras' },
  { dia: 15, mes: 4, descripcion: 'Práctica de UI Dinámica' },
  { dia: 22, mes: 5, descripcion: 'Entrega Parcial de Proyecto' }
];

let listaDeHitos = [...listaDeHitosLocal];
let mesActual;
let anioActual;

const esBisiesto = (anio) => (anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0);

function obtenerTotalDiasDelMes(mes, anio) {
  if (mes === 1) {
    return esBisiesto(anio) ? 29 : 28;
  }
  return new Date(anio, mes + 1, 0).getDate();
}

async function cargarHitosDesdeArchivo() {
  try {
    const respuesta = await fetch('hitos.json');
    if (!respuesta.ok) {
      throw new Error('No se pudo cargar hitos.json');
    }
    const datos = await respuesta.json();
    return Array.isArray(datos) ? datos : listaDeHitosLocal;
  } catch (error) {
    console.warn('No se pudo cargar hitos.json, usando hitos locales.', error);
    return listaDeHitosLocal;
  }
}

function generarCalendario(mes, anio) {
  contenedorDias.innerHTML = '';
  nombreMesTitulo.textContent = `${nombresMeses[mes]} ${anio}`;

  const primerDiaSemana = new Date(anio, mes, 1).getDay();
  const totalDias = obtenerTotalDiasDelMes(mes, anio);
  const hoy = new Date();
  const esMesActual = mes === hoy.getMonth() && anio === hoy.getFullYear();

  for (let i = 0; i < primerDiaSemana; i++) {
    const vacio = document.createElement('div');
    vacio.className = 'celda-vacia';
    contenedorDias.appendChild(vacio);
  }

  for (let dia = 1; dia <= totalDias; dia++) {
    const celda = document.createElement('div');
    celda.className = 'celda-dia';
    celda.textContent = dia;

    if (esMesActual && dia === hoy.getDate()) {
      celda.classList.add('hoy');
      celda.setAttribute('title', 'Hoy');
    }

    const hito = listaDeHitos.find((item) => item.dia === dia && item.mes === mes);
    if (hito) {
      celda.classList.add('evento-marcado');
      celda.setAttribute('title', hito.descripcion);
      const etiqueta = document.createElement('span');
      etiqueta.className = 'descripcion-hito';
      etiqueta.textContent = hito.descripcion;
      celda.appendChild(etiqueta);
    }

    contenedorDias.appendChild(celda);
  }

  mostrarHitosDelMes(mes, anio);
}

function mostrarHitosDelMes(mes, anio) {
  listaHitosEl.innerHTML = '';
  const hitosDelMes = listaDeHitos.filter((item) => item.mes === mes);

  if (hitosDelMes.length === 0) {
    const sinHitos = document.createElement('li');
    sinHitos.className = 'sin-hitos';
    sinHitos.textContent = 'No hay hitos para este mes.';
    listaHitosEl.appendChild(sinHitos);
    return;
  }

  hitosDelMes.forEach((hito) => {
    const item = document.createElement('li');
    item.className = 'hito-item';
    item.innerHTML = `<span class="hito-dia">${hito.dia}</span>${hito.descripcion}`;
    listaHitosEl.appendChild(item);
  });
}

function actualizarCalendario() {
  generarCalendario(mesActual, anioActual);
}

function cambiarMes(delta) {
  mesActual += delta;
  if (mesActual < 0) {
    mesActual = 11;
    anioActual -= 1;
  } else if (mesActual > 11) {
    mesActual = 0;
    anioActual += 1;
  }
  actualizarCalendario();
}

prevBtn.addEventListener('click', () => cambiarMes(-1));
nextBtn.addEventListener('click', () => cambiarMes(1));

async function inicializarCalendario() {
  listaDeHitos = await cargarHitosDesdeArchivo();
  const fechaActual = new Date();
  mesActual = fechaActual.getMonth();
  anioActual = fechaActual.getFullYear();
  actualizarCalendario();
}

document.addEventListener('DOMContentLoaded', inicializarCalendario);
