# 🚀 Portafolio Personal — Sebastián Ortega (`feature/pf-js-setup`)

Portafolio web personal desarrollado con **HTML5 semántico**, **Tailwind CSS**, **CSS3 personalizado** y **JavaScript (ES6+)** para el modelado lógico del perfil profesional.

---

## 📋 Bitácora de Desarrollo — T3.2: Modelado de Perfil en JavaScript

* **Fecha:** 14 de diciembre de 2026
* **Rama de trabajo:** `feature/pf-js-setup`
* **Archivos involucrados:** `index.html`, `css/styles.css`, `js/main.js`, `README.md`

---

## 🛠️ 1. Qué se agregó hoy y explicación técnica a detalle

### Paso 1: Creación de `js/main.js` y enlace con atributo `defer`
Se creó la carpeta `js/` en la raíz del proyecto junto con el archivo `js/main.js`, y se enlazó dentro de la etiqueta `<head>` de `index.html`:

```html
<script src="./js/main.js" defer></script>
```

* **¿Por qué en el `<head>` con `defer`?**
  Cuando el navegador lee un documento HTML y encuentra un `<script>` tradicional sin atributos, detiene el renderizado visual (bloquea el DOM) hasta descargar y ejecutar el archivo JavaScript. Al añadir el atributo booleano **`defer`**:
  1. **Descarga paralela (no bloqueante):** El navegador descarga `main.js` en segundo plano mientras termina de dibujar todo el HTML y los estilos sin frenar la experiencia del usuario.
  2. **Ejecución ordenada tras el DOM:** Garantiza que el código JavaScript se ejecute únicamente cuando el árbol DOM completo ha sido analizado (`DOMContentLoaded`), evitando errores por intentar acceder a elementos HTML que aún no existen.
  3. **Ruta relativa explícita (`./js/main.js`):** Indica que la carpeta `js/` está al mismo nivel raíz que `index.html`, asegurando una respuesta `200 OK` tanto en Live Server como en GitHub Pages.

---

### Paso 2: Declaración de datos del perfil (`const` vs. `let`)
Se modelaron **9 datos reales** del perfil profesional aplicando el principio de inmutabilidad por defecto:

* **Datos inmutables declarados con `const`:**
  * `nombre` (`"Juan Sebastián Ortega Mesa"`)
  * `rol` (`"Desarrollador Web Full-Stack en formación"`)
  * `ciudad` (`"Medellín, Colombia"`)
  * `correo` (`"juansebastianortegamesa@gmail.com"`)
  * `github` (`"https://github.com/juansebastianortegamesa-ai"`)
  * `frase` (`"'tomate la vida con una gran sonrisa -eikichi onizuka."`)
  * *Decisión técnica:* `const` crea una referencia constante en memoria que impide reasignaciones accidentales (`TypeError` si se intenta sobrescribir), comunicando claramente qué información es fija.
* **Datos mutables declarados con `let`:**
  * `aniosPractica` (`1`) — Incrementará conforme avance la experiencia profesional.
  * `disponible` (`true`) — Permite alternar el estado de disponibilidad laboral (`true` / `false`).
  * `sitioWeb` (`null`) — Cambiará a un `string` con la URL pública cuando el dominio esté desplegado.
  * *Prohibición de `var`:* No se utiliza `var` en ningún punto del código para evitar problemas de *scope* global, contaminación de `window` y *hoisting* inseguro.

---

### Paso 3: Auditoría de tipos con `typeof` y uso intencional de `null`
Se verificó el tipo de cada variable utilizando el operador unario `typeof` y se consolidó la auditoría en un arreglo de objetos impreso con `console.table(tablaTiposPerfil)`, cubriendo **9 datos con 4 resultados distintos de `typeof`**:

| Variable | Valor asignado | Resultado de `typeof` | Naturaleza del dato |
| :--- | :--- | :--- | :--- |
| `nombre` | `"Juan Sebastián Ortega Mesa"` | `'string'` | Cadena de texto |
| `rol` | `"Desarrollador Web Full-Stack en formación"` | `'string'` | Cadena de texto |
| `ciudad` | `"Medellín, Colombia"` | `'string'` | Cadena de texto |
| `aniosPractica` | `1` | `'number'` | Valor numérico puro |
| `disponible` | `true` | `'boolean'` | Valor lógico binario |
| `correo` | `"juansebastianortegamesa@gmail.com"` | `'string'` | Cadena de texto |
| `github` | `"https://github.com/juansebastianortegamesa-ai"` | `'string'` | Cadena de texto |
| `frase` | `"Código limpio, lógica sólida y aprendizaje continuo."` | `'string'` | Cadena de texto |
| `sitioWeb` | `null` | `'object'` | Ausencia intencional de valor |

#### ¿Por qué `sitioWeb = null` y NO `undefined`?
1. **Semántica de diseño:**
   * `undefined` significa que una variable fue declarada pero **no inicializada** (o que se intenta leer una propiedad inexistente). Representa una ausencia accidental o pendiente de definir por el motor de JavaScript.
   * `null` representa una **asignación explícita e intencional de "sin valor"**. Al escribir `let sitioWeb = null;`, se deja constancia en el modelo de datos de que el atributo `sitioWeb` existe y fue contemplado en la estructura del perfil, pero actualmente está vacío a propósito hasta contar con un dominio en producción.
2. **Comportamiento histórico de `typeof null === 'object'`:**
   * Aunque `null` es un valor primitivo en JavaScript, `typeof null` devuelve `'object'` debido a un bug histórico de la primera versión de JS en 1995 (donde la etiqueta de bits `000` identificaba tanto a los objetos como al puntero nulo). El estándar ECMAScript conserva este comportamiento por retrocompatibilidad web.

---

### Paso 4: Tarjeta de presentación multilínea con un único Template Literal
Se construyó la salida principal en consola dentro de una única constante `tarjetaPresentacion` delimitada por comillas invertidas (`` `...` ``):

* **Ventajas de sintaxis aplicadas:**
  * **Multilínea nativa:** Conserva los saltos de línea e indentación visual sin necesidad de concatenar cadenas con `+` ni insertar caracteres de escape `\n`.
  * **Interpolación de expresiones `${...}`:** Permite incrustar variables directamente e incluso evaluar lógica en línea:
    * **Operador ternario (`? :`):** `${disponible ? 'Sí (abierto a proyectos y oportunidades)' : 'No disponible'}` traduce el booleano `true` a un mensaje comprensible para cualquier reclutador.
    * **Operador Nullish Coalescing (`??`):** `${sitioWeb ?? 'Sin dominio asignado aún (null)'}` detecta exclusivamente `null` o `undefined` para mostrar un texto de respaldo limpio.

---

## 🧪 2. Cómo se probó y verificación de criterios

1. **Ejecución en servidor local:** Se abrió `index.html` mediante la extensión **Live Server** en Visual Studio Code.
2. **Inspección en DevTools (`F12` > Console):**
   * Se confirmó la impresión limpia de la tarjeta de presentación multilínea con todos los datos interpolados.
   * Se verificó la tabla generada por `console.table(tablaTiposPerfil)` mostrando las 9 variables, sus valores y los 4 tipos (`string`, `number`, `boolean`, `object`).
   * Se comprobó la ausencia total de errores de sintaxis o referencia.
3. **Auditoría de carga (`F12` > Network):**
   * Con la opción *Disable cache* habilitada, se recargó la página y se verificó que `main.js` responde con código de estado **`200 OK`**.
4. **Control de versiones en Git:**
   * Trabajo aislado en la rama `feature/pf-js-setup` mediante commits atómicos (`feat(js)`, `feat(html)`, `docs(readme)`).

---

## 📸 3. Evidencia de funcionalidad

> **Captura de consola:** Guarda tu captura de pantalla mostrando el portafolio junto con DevTools (`Console` con la tarjeta de presentación y la tabla `console.table`) en `img/evidencia-pf-js.png`.

![Evidencia de consola en Portafolio JS](img/evidencia-pf-js.png)

---

## Bitácora de Desarrollo — Saludo dinámico y reglas de validación de contacto

* **Fecha:** 29 de diciembre de 2026
* **Rama de trabajo:** `feature/pf-saludo-validacion` (parte de `main`, commit `51c56d8`)
* **Archivos involucrados:** `js/main.js`, `js/pruebas-js/test-contacto.js`, `BITACORA-JS.md`, `img/evidencia-pf-saludo-validacion.png`
* **Fuera de alcance en esta rama:** No se modificaron `index.html` ni `css/styles.css`, ni el enlace `href="https://github.com/"` del botón `Mi GitHub` en `#quien-soy` (pendiente para una rama posterior). Tampoco se agregó todavía un `<form>` de contacto en el HTML.

---

### 1. Qué se agregó hoy y explicación técnica a detalle

#### Paso 1: Convenciones aplicadas e integridad de la Parte 1
Se añadió `'use strict';` en la primera línea de `js/main.js` para habilitar el modo estricto de JavaScript (evita variables globales accidentales y errores silenciosos). Se conservó intacta toda la Parte 1 (`nombre`, `rol`, `ciudad`, `correo`, `github`, `frase`, `aniosPractica`, `disponible`, `sitioWeb = null`, `tarjetaPresentacion`, `tablaTiposPerfil` con `console.table` y la nota técnica sobre `null`), reutilizando `nombre` y `disponible` sin redeclararlos. Todo el código nuevo usa nombres descriptivos en `camelCase`, comparación estricta (`===` y `!==`) y cero emojis en código fuente, comentarios o salidas de consola.

#### Paso 2: Saludo dinámico según la hora real y pruebas con `while`
Se implementó la función `obtenerSaludoPorHora(horaEvaluada)` con estructura `if / else if / else`:

* **Validación de entrada:** Comprueba `typeof horaEvaluada === 'number' && Number.isInteger(horaEvaluada) && horaEvaluada >= 0 && horaEvaluada <= 23`. Si no cumple (negativos, decimales, mayores a 23, `NaN`, cadenas, `null`, `undefined`, etc.), devuelve `'Hora inválida: debe ser un número entero entre 0 y 23.'`.
* **Rangos horarios:**
  * `6` a `11` -> `Buenos días`
  * `12` a `18` -> `Buenas tardes`
  * `19` a `23` y `0` a `5` -> `Buenas noches`
* **Hora real del usuario:** La variable `hora` se obtiene con `new Date().getHours()` y se imprime junto con los minutos formateados (`padStart(2, '0')`) bajo el formato `[hora real=HH:MM] <saludo>, <nombre>.`. Se dejó documentado en comentario que `hora` puede sustituirse por un entero fijo (`0` a `23`) para pruebas manuales.
* **Pruebas con ciclo `while`:** Se definió `horasPrueba = [6, 13, 20, 0]` y un ciclo `while` que recorre el arreglo imprimiendo `[while hora=...] <saludo>, <nombre>.` para validar los límites y cada franja horaria.

#### Paso 3: Disponibilidad con operador ternario y comparación estricta
Se evaluó la variable existente `disponible` mediante `disponible === true ? ... : ...`, mostrando en consola si el perfil está disponible o no para nuevos proyectos sin usar igualdad débil (`==`).

#### Paso 4: Validación universal de contacto y reporte acumulado
Se creó la función auxiliar `quitarEspaciosYControl(texto)` y la función principal `validarMensajeContacto(nombreContacto, correoContacto, mensajeContacto)` aplicando limpieza con `typeof ... === 'string'` y `.trim()`, operadores lógicos y evaluación *truthy/falsy*:

* **Nombre:** Si `!nombreLimpio` (*falsy* tras `trim()`), acumula `'El nombre es obligatorio.'`.
* **Correo:**
  * Si `!correoLimpio`, acumula `'El correo es obligatorio.'`.
  * Valida longitud total máxima (`254` caracteres).
  * Recorre `correoLimpio.length` mediante un ciclo `for` contando cuántas `'@'` contiene (`cantidadArrobas`) y detectando cualquier espacio en blanco o carácter de control (`codigo <= 32`, `127` o `/\s/`).
  * Distingue si hay `0` arrobas o más de `1` (reportando la cantidad encontrada), y si `cantidadArrobas !== 1` también verifica si falta `'.'`.
  * Cuando `cantidadArrobas === 1`, divide en `parteLocal` y `dominio` para validar reglas estructurales reales:
    * `parteLocal`: no vacía, máximo `64` caracteres, sin punto al inicio/final, sin puntos consecutivos (`..`) y solo caracteres ASCII permitidos.
    * `dominio`: no vacío, máximo `253` caracteres, al menos un `.`, sin punto al inicio/final, sin `..`, etiquetas DNS válidas de hasta `63` caracteres y extensión TLD válida (mínimo 2 letras o formato punycode `xn--...`).
* **Mensaje:** Obligatorio y de al menos `20` caracteres tras `trim()`, mostrando la longitud actual cuando queda por debajo del mínimo.
* **Reporte acumulado:** En lugar de detenerse en el primer fallo, agrega todos los errores en el arreglo `errores`, los une en una sola cadena (`Errores de validación de contacto (<cantidad>): <errores separados por " | ">`) y los muestra mediante `console.error` (retornando `false`). Si no hay errores, emite el mensaje de éxito con `console.info` y retorna `true`.
* **Casos de prueba en `js/main.js` (sin colisionar con constantes globales):**
  * **Caso inválido:** `nombrePruebaInvalido = '   '`, `correoPruebaInvalido = 'usuario@@dominio'`, `mensajePruebaInvalido = 'Hola corto'` -> acumula 4 errores en un solo `console.error` (nombre vacío, 2 arrobas, falta de punto en el dominio y mensaje de 10 caracteres).
  * **Caso válido:** `nombrePruebaValido = 'Camila Restrepo'`, `correoPruebaValido = 'camila.restrepo@empresa.co'`, `mensajePruebaValido = 'Hola Juan, nos gustaría conversar sobre una colaboración frontend.'` -> imprime éxito mediante `console.info`.

#### Paso 5: Suite de pruebas automatizadas (`js/pruebas-js/test-contacto.js`)
Se creó una suite independiente en Node.js (sin enlazarse en `index.html`) utilizando `node:fs`, `node:path`, `node:vm` y `node:assert/strict` para auditar `js/main.js` y verificar la conexión real con `index.html`:

* **Corrección de rutas:** En el primer intento se ejecutó `node js/pruebas-contacto.test.js` y arrojó `MODULE_NOT_FOUND`, porque el archivo estaba ubicado en `js/pruebas-js/test-contacto.js`. Se ajustaron las rutas relativas internas (`..` para `main.js` y `../..` para `index.html`) antes de ejecutar la suite.
* **Corrección del analizador estático:** Se reemplazó el limpiador de comentarios y cadenas basado en regex simple por un lector léxico (`quitarComentariosYTextos`) que evita truncar URLs con `//` (como el enlace de GitHub) y maneja comillas simples dentro de expresiones regulares.

---

### 2. Cómo se probó y verificación de criterios

1. **Pruebas automatizadas en PowerShell (`Node.js v24.22.0`):**
   Comando ejecutado:
   ```powershell
   node js/pruebas-js/test-contacto.js
   ```
   Salida obtenida (`9 aprobadas, 0 fallidas`):
   ```text
   [PASS] Convenciones: "use strict", sin emojis y solo === / !==
   [INFO] index.html no contiene un <form> de contacto todavía (esperado en esta rama).
   [PASS] Conexión real: index.html enlaza js/main.js una vez y con defer
   [PASS] Parte 1 intacta, salidas de while y casos iniciales
   [PASS] Saludo con hora real en fronteras (00:00 a 23:59)
   [PASS] Ternario de disponibilidad en ambas ramas
   [PASS] obtenerSaludoPorHora cubre 0..23 y -0
   [PASS] obtenerSaludoPorHora rechaza entradas inválidas
   [PASS] validarMensajeContacto acepta casos válidos universales
   [PASS] validarMensajeContacto rechaza correos inválidos y acumula todo

   Resumen final: 9 aprobadas, 0 fallidas.
   ```
2. **Inspección en Brave DevTools (`http://127.0.0.1:5500/`):**
   * En la verificación en consola se confirmó la ejecución de la Parte 1 (`tarjetaPresentacion`, `Array(9)` de `console.table` y nota técnica sobre `null`), los 4 saludos del ciclo `while`, el mensaje de disponibilidad, la salida en rojo de `console.error` y la salida de `console.info` bajo `Default levels`.
   * **Avisos ajenos a `js/main.js`:** La advertencia amarilla de `cdn.tailwindcss.com` en `(index):64` y el error `404` de `:5500/favicon.ico:1` provienen de la configuración base de `index.html` y de la ausencia de favicon; no se modificaron por alcance de esta rama.
3. **Control de versiones en Git:**
   * La rama `feature/pf-saludo-validacion` se subió al repositorio remoto con `git push --set-upstream origin feature/pf-saludo-validacion`, quedando vinculada a `origin/feature/pf-saludo-validacion`.
   * Pull Request listo para abrir en: `https://github.com/juansebastianortegamesa-ai/PORTAFOLIO-personal/pull/new/feature/pf-saludo-validacion`.

---

### 3. Evidencia de funcionalidad

> **Captura de consola:** `img/evidencia-pf-saludo-validacion.png` (verificar que muestre la línea `[hora real=HH:MM]`, los 4 saludos del ciclo `while`, el mensaje de disponibilidad, el reporte acumulado de 4 errores en `console.error` y el caso válido en `console.info`).

![Evidencia de saludo dinámico y validación de contacto](img/evidencia-pf-saludo-validacion.png)

