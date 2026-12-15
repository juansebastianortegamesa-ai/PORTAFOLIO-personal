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