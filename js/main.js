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