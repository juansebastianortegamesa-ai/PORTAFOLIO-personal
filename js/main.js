'use strict';

const nombre = 'Juan Sebastián Ortega Mesa';
const rol = 'Desarrollador Web Full-Stack en formación';
const ciudad = 'Medellín, Colombia';
const correo = 'juansebastianortegamesa@gmail.com';
const github = 'https://github.com/juansebastianortegamesa-ai';
const frase = 'tomate la vida con una gran sonrisa -eikichi onizuka.';


let aniosPractica = 1;
let disponible = true;

// dato vacío (null)
let sitioWeb = null;

// 2. Tarjeta de presentación construida con un ÚNICO template literal multilínea
const tarjetaPresentacion = `
======================================================================
  PERFIL PROFESIONAL | PORTAFOLIO DEV
======================================================================
  Nombre:       ${nombre}
  Rol:          ${rol}
  Ciudad:       ${ciudad}
  Práctica:     ${aniosPractica} año de práctica constante
  Disponible:   ${disponible ? 'Sí (abierto a proyectos y oportunidades)' : 'No disponible'}
  Correo:       ${correo}
  GitHub:       ${github}
  Sitio Web:    ${sitioWeb ?? 'Sin dominio asignado aún (null)'}
----------------------------------------------------------------------
  "${frase}"
======================================================================
`;

console.log(tarjetaPresentacion);

// 3. tipos de datos con el typeof //
const tablaTiposPerfil = [
  { dato: 'nombre', valor: nombre, tipo: typeof nombre },
  { dato: 'rol', valor: rol, tipo: typeof rol },
  { dato: 'ciudad', valor: ciudad, tipo: typeof ciudad },
  { dato: 'aniosPractica', valor: aniosPractica, tipo: typeof aniosPractica },
  { dato: 'disponible', valor: disponible, tipo: typeof disponible },
  { dato: 'correo', valor: correo, tipo: typeof correo },
  { dato: 'github', valor: github, tipo: typeof github },
  { dato: 'frase', valor: frase, tipo: typeof frase },
  { dato: 'sitioWeb', valor: sitioWeb, tipo: typeof sitioWeb },
];

//la tabla de datos//
console.table(tablaTiposPerfil);

// 4. Explicación explícita en consola sobre el uso intencional de null
console.log(
  'Nota técnica: sitioWeb tiene valor null porque el dominio aún no existe de forma intencional; no es undefined porque la variable sí fue declarada e inicializada explícitamente.'
);

// 5. Saludo dinámico según la hora real del usuario (if / else if / else)
function obtenerSaludoPorHora(horaEvaluada) {
  const esEnteroValido =
    typeof horaEvaluada === 'number' &&
    Number.isInteger(horaEvaluada) &&
    horaEvaluada >= 0 &&
    horaEvaluada <= 23;

  if (!esEnteroValido) {
    return 'Hora inválida: debe ser un número entero entre 0 y 23.';
  } else if (horaEvaluada >= 6 && horaEvaluada <= 11) {
    return 'Buenos días';
  } else if (horaEvaluada >= 12 && horaEvaluada <= 18) {
    return 'Buenas tardes';
  } else {
    return 'Buenas noches';
  }
}

// Usa la hora local actual; puede sustituirse por un entero fijo (0 a 23) para pruebas manuales.
const fechaActual = new Date();
const hora = fechaActual.getHours();
const horaFormateada = String(hora).padStart(2, '0');
const minutosFormateados = String(fechaActual.getMinutes()).padStart(2, '0');
console.log(
  `[hora real=${horaFormateada}:${minutosFormateados}] ${obtenerSaludoPorHora(hora)}, ${nombre}.`
);

// Pruebas de horas clave con ciclo while
const horasPrueba = [6, 13, 20, 0];
let indiceHora = 0;

while (indiceHora < horasPrueba.length) {
  const horaActual = horasPrueba[indiceHora];
  console.log(
    `[while hora=${horaActual}] ${obtenerSaludoPorHora(horaActual)}, ${nombre}.`
  );
  indiceHora += 1;
}

// 6. Disponibilidad con operador ternario y comparación estricta
const estadoDisponibilidad =
  disponible === true
    ? `${nombre} está disponible para nuevos proyectos.`
    : `${nombre} no está disponible para nuevos proyectos en este momento.`;

console.log(estadoDisponibilidad);

// 7. Validación universal de contacto con acumulación completa de errores
function quitarEspaciosYControl(texto) {
  let resultado = '';

  for (let indice = 0; indice < texto.length; indice += 1) {
    const caracter = texto[indice];
    const codigo = texto.charCodeAt(indice);
    const esEspacioOControl =
      codigo <= 32 || codigo === 127 || /\s/.test(caracter);

    if (!esEspacioOControl) {
      resultado += caracter;
    }
  }

  return resultado;
}

function validarMensajeContacto(nombreContacto, correoContacto, mensajeContacto) {
  const nombreLimpio =
    typeof nombreContacto === 'string' ? nombreContacto.trim() : '';
  const correoLimpio =
    typeof correoContacto === 'string' ? correoContacto.trim() : '';
  const mensajeLimpio =
    typeof mensajeContacto === 'string' ? mensajeContacto.trim() : '';

  const errores = [];

  if (!nombreLimpio) {
    errores.push('El nombre es obligatorio.');
  }

  if (!correoLimpio) {
    errores.push('El correo es obligatorio.');
  } else {
    if (correoLimpio.length > 254) {
      errores.push('El correo no puede superar los 254 caracteres.');
    }

    let cantidadArrobas = 0;
    let tieneEspacioOControl = false;

    for (
      let indiceCaracter = 0;
      indiceCaracter < correoLimpio.length;
      indiceCaracter += 1
    ) {
      const caracterActual = correoLimpio[indiceCaracter];
      const codigoCaracter = correoLimpio.charCodeAt(indiceCaracter);

      if (caracterActual === '@') {
        cantidadArrobas += 1;
      }

      if (
        codigoCaracter <= 32 ||
        codigoCaracter === 127 ||
        /\s/.test(caracterActual)
      ) {
        tieneEspacioOControl = true;
      }
    }

    if (tieneEspacioOControl) {
      errores.push(
        'El correo no debe contener espacios ni caracteres de control.'
      );
    }

    if (cantidadArrobas === 0) {
      errores.push('El correo debe contener exactamente un "@".');
    } else if (cantidadArrobas > 1) {
      errores.push(
        `El correo debe contener exactamente un "@" (se encontraron ${cantidadArrobas}).`
      );
    }

    if (cantidadArrobas !== 1 && !correoLimpio.includes('.')) {
      errores.push('El correo debe incluir un dominio con al menos un ".".');
    }

    if (cantidadArrobas === 1) {
      const indiceArroba = correoLimpio.indexOf('@');
      const parteLocal = correoLimpio.slice(0, indiceArroba);
      const dominio = correoLimpio.slice(indiceArroba + 1);

      const patronCaracteresLocal = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+$/;
      const patronEtiquetaDominio =
        /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
      const patronExtensionTld =
        /^(?:[a-zA-Z]{2,63}|xn--[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,57}[a-zA-Z0-9])?)$/;

      if (!parteLocal) {
        errores.push('El correo debe incluir un usuario antes del "@".');
      } else {
        const parteLocalSinEspacios = quitarEspaciosYControl(parteLocal);

        if (parteLocal.length > 64) {
          errores.push(
            'La parte local del correo (antes de "@") no puede superar los 64 caracteres.'
          );
        }

        if (
          parteLocalSinEspacios.startsWith('.') ||
          parteLocalSinEspacios.endsWith('.')
        ) {
          errores.push(
            'La parte local del correo no puede iniciar ni terminar con ".".'
          );
        }

        if (parteLocalSinEspacios.includes('..')) {
          errores.push(
            'La parte local del correo no puede contener puntos consecutivos ("..").'
          );
        }

        if (
          parteLocalSinEspacios.length > 0 &&
          !patronCaracteresLocal.test(parteLocalSinEspacios)
        ) {
          errores.push(
            'La parte local del correo contiene caracteres no permitidos.'
          );
        }
      }

      if (!dominio) {
        errores.push('El correo debe incluir un dominio después del "@".');
      } else {
        const dominioSinEspacios = quitarEspaciosYControl(dominio);

        if (dominio.length > 253) {
          errores.push('El dominio del correo no puede superar los 253 caracteres.');
        }

        if (!dominio.includes('.')) {
          errores.push(
            'El dominio del correo debe contener al menos un "." (ejemplo: dominio.com).'
          );
        }

        if (
          dominioSinEspacios.startsWith('.') ||
          dominioSinEspacios.endsWith('.')
        ) {
          errores.push(
            'El dominio del correo no puede iniciar ni terminar con ".".'
          );
        }

        if (dominioSinEspacios.includes('..')) {
          errores.push(
            'El dominio del correo no puede contener puntos consecutivos ("..").'
          );
        }

        const etiquetasNoVacias = dominio
          .split('.')
          .map((etiqueta) => quitarEspaciosYControl(etiqueta))
          .filter((etiqueta) => etiqueta.length > 0);

        const etiquetasInvalidas = [];
        for (
          let indiceEtiqueta = 0;
          indiceEtiqueta < etiquetasNoVacias.length;
          indiceEtiqueta += 1
        ) {
          const etiquetaActual = etiquetasNoVacias[indiceEtiqueta];
          if (!patronEtiquetaDominio.test(etiquetaActual)) {
            etiquetasInvalidas.push(etiquetaActual);
          }
        }

        if (etiquetasInvalidas.length > 0) {
          errores.push(
            `El dominio contiene etiquetas no válidas (${etiquetasInvalidas.join(', ')}).`
          );
        }

        if (
          dominio.includes('.') &&
          !dominioSinEspacios.endsWith('.') &&
          etiquetasNoVacias.length > 0
        ) {
          const extensionDominio =
            etiquetasNoVacias[etiquetasNoVacias.length - 1];
          if (
            patronEtiquetaDominio.test(extensionDominio) &&
            !patronExtensionTld.test(extensionDominio)
          ) {
            errores.push(
              'La extensión del dominio (por ejemplo, .com o .co) debe tener al menos 2 letras válidas.'
            );
          }
        }
      }
    }
  }

  if (!mensajeLimpio) {
    errores.push('El mensaje es obligatorio (mínimo 20 caracteres).');
  } else if (mensajeLimpio.length < 20) {
    errores.push(
      `El mensaje debe tener al menos 20 caracteres (actual: ${mensajeLimpio.length}).`
    );
  }

  if (errores.length > 0) {
    const reporteErrores = `Errores de validación de contacto (${errores.length}): ${errores.join(' | ')}`;
    console.error(reporteErrores);
    return false;
  }

  console.info(
    `Mensaje de contacto válido para ${nombreLimpio} (${correoLimpio}).`
  );
  return true;
}

// Casos de prueba de validación (nombres distintos a las constantes globales)
const nombrePruebaInvalido = '   ';
const correoPruebaInvalido = 'usuario@@dominio';
const mensajePruebaInvalido = 'Hola corto';
validarMensajeContacto(
  nombrePruebaInvalido,
  correoPruebaInvalido,
  mensajePruebaInvalido
);

const nombrePruebaValido = 'Camila Restrepo';
const correoPruebaValido = 'camila.restrepo@empresa.co';
const mensajePruebaValido =
  'Hola Juan, nos gustaría conversar sobre una colaboración frontend.';
validarMensajeContacto(
  nombrePruebaValido,
  correoPruebaValido,
  mensajePruebaValido
);