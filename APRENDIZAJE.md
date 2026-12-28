# Aprendizaje

Registro de cómo trabajo con IA en Full Stack Open. Cada sesión se agrega al final.

---

## Sesión 1 — 18 de noviembre de 2026: preparar el repo

### Conceptos que aprendí
- **Cómo funciona el curso**: 14 partes, una a la vez. Con 72 ejercicios de las partes 0-7 consigo el certificado.
- **Enviar una parte la cierra para siempre**: hay que hacer todos los ejercicios de esa parte antes de enviarla.
- **Nombres sin espacios**: en la terminal, `cd parte 0` falla; por eso uso `part0` o `parte-0`.
- **`package.json` vs `node_modules`**: el primero es la receta (dependencias + scripts), el segundo son los ingredientes que descarga `npm install`.
- **`.gitignore`**: le dice a Git qué no subir (`node_modules`, `.env`).
- **`git remote add origin`**: conecta la carpeta con el repo de GitHub.
- **`git push -u`**: deja la rama conectada con GitHub; se hace una sola vez por rama.

### Decisiones que tomamos y por qué
- **Repo público**: para que los reclutadores vean mi código.
- **Un repo, una carpeta por parte y una carpeta por app** (`part1/courseinfo`, `part1/unicafe`…): cada app tiene su propio `package.json`.
- **La IA hizo el setup inicial** (README, .gitignore, primer commit) para partir rápido. Desde la parte 0, el código lo escribo yo.

### Pendiente para la próxima sesión
- Ejecutar `git remote add origin ...` y `git push -u origin main`.
- Responder: con una rama nueva `part0`, ¿`git push` solo o `git push -u origin part0`?
- Decidir si `MENSAJE-INICIO.md` se sube al repo público o va al `.gitignore`.
- Concretar mi objetivo: cuántas horas a la semana y qué quiero saber hacer solo al terminar.
- Buscar en la parte 0 las reglas del curso sobre el uso de IA.

### Qué practicar
- Comandos básicos de Git: `remote`, `push -u`, ramas.

---

## Sesión 2 — 20 al 23 de noviembre de 2026: partes 0 y 1 (hasta el 1.9)

### Conceptos que aprendí
- **SPA y formulario tradicional**: si el formulario envía la nota, la página se recarga; si lo hace JavaScript con `preventDefault`, no.
- **Componentes y props**: el que envía pone la etiqueta y el que recibe la lee igual, letra por letra.
- **Alcance**: un componente no ve las variables de `App`, solo lo que le llega por props.
- **Objetos y arreglos**: `.` para objetos y `[0]` para listas. El dato se abre en un solo lugar.
- **Desestructuración**: `({ good, neutral, bad })` abre la caja al recibirla.
- **Estado con `useState`**: guarda el dato y le avisa a React para que ejecute el componente otra vez. Con `let`, la pantalla no cambia.
- **Eventos**: `onClick` recibe una función, no el resultado de llamarla.
- **Estado o variable**: si se puede calcular con otros datos, no es un estado.
- **No mutar el estado**: `...` para copiar objetos y `concat` para listas.
- **Renderizado condicional**: un `return` termina la función.
- **Leer la consola**: la primera línea roja casi siempre dice qué está mal.

### Decisiones que tomamos y por qué
- **1.5**: abrir `course` en `App`, para no cambiar los otros componentes.
- **1.6**: un estado por botón, porque son datos independientes.
- **1.7**: total, promedio y positivas son variables calculadas.
- **1.9**: el `if` va en `Statistics`, porque ahí vive `total`.

### Cómo usé la IA
- Preparó los proyectos y puso el código inicial del curso.
- En 0.5 y 0.6 escribió los archivos; casi todo el texto del 0.6 es suyo.
- En courseinfo y unicafe escribí el código con pistas, y a veces vi la solución explicada. Pegó partes que le mandé y corrigió detalles en 1.6, 1.8 y 1.9.
- Repetí courseinfo varias veces en una rama de práctica, hasta hacerlo sin pistas.

### Qué practicar
- Repetir unicafe del 1.6 al 1.9 sin mirar.
- Explicar el orden: `setGood` → `App` → `Statistics` → pantalla.
- Revisar nombres letra por letra.

### Pendiente para la próxima sesión
- 1.10: componentes `StatisticLine` y `Button`. Primera pregunta: qué es igual y qué cambia entre los `<p>`.
- 1.11 a 1.14, y después enviar la parte 1.

---

## Sesión 3 — 24 y 25 de noviembre de 2026: parte 1 completa (1.10 a 1.14)

### Conceptos que aprendí
- **Componentes reutilizables**: `Button` y `StatisticLine` tienen una sola estructura y cambian según sus props.
- **Funciones por props**: se pasa la función sin llamarla.
- **Tablas HTML**: `table`, `tbody`, `tr` y `td`; React avisa en la consola si la estructura no es válida.
- **Número al azar**: `Math.floor(Math.random() * lista.length)` da una posición válida.
- **Copiar un arreglo**: `[...votos]` crea una lista nueva. Si muto la misma, React cree que nada cambió.
- **Listas paralelas**: la misma posición en `votos` y en `anecdotes` habla de la misma anécdota.
- **`Math.max(...votos)`**: da el valor más alto.
- **`indexOf(valor)`**: da la posición; `-1` si no está y la primera si se repite.

### Decisiones que tomamos y por qué
- **1.13**: los votos van en un arreglo, con un casillero por anécdota.
- **1.14**: `maximo` y `posicion` son variables, porque se calculan desde `votos`.
- **Empates**: se muestra la primera de la lista; el enunciado permite cualquiera.

### Cómo usé la IA
- Preparó el proyecto, pegó el código inicial y probó la app.
- Explicó los conceptos y me dio pistas. En algunos pasos vi la solución antes de escribirla, como en 1.12 y en las dos líneas finales del JSX de 1.14.
- Repetí unicafe en una rama de práctica.

### Qué practicar
- Repetir anecdotes sin mirar.
- Distinguir valor y posición, y lista completa y un solo elemento.

### Pendiente para la próxima sesión
- Enviar la parte 1 y empezar la parte 2.

---

## Sesión 4 — 26 al 29 de noviembre de 2026: parte 2 completa (2.1 a 2.19)

### Conceptos que aprendí
- **`map` y `key`**: `map` convierte una lista en otra lista; cada elemento necesita un `key` único.
- **`filter`, `find`, `some` y `reduce`**: `filter` da una lista, `find` da un elemento (o `undefined`), `some` da sí o no y `reduce` junta todo en un valor.
- **Módulos**: `export default` en un archivo e `import` en otro, con la ruta relativa `./`.
- **Formularios controlados**: `value` + `onChange`, y `event.preventDefault()` en el `onSubmit`.
- **Props**: lo de la izquierda es la etiqueta, lo de la derecha el valor. El estado vive en `App` y baja por props.
- **json-server y axios**: un servidor de prueba con `db.json`, y axios para pedirle datos. Las promesas se esperan con `.then`.
- **`useEffect` con `[]`**: pide los datos una sola vez, al cargar la página.
- **Métodos REST**: GET para ver, POST para crear, DELETE para borrar y PUT para reemplazar; el id va en la URL.
- **Módulo de servicios**: la "telefonista" que habla con el servidor y devuelve solo `response.data`.
- **Copiar un objeto cambiando un campo**: `{ ...persona, number: nuevo }`.
- **Notificaciones**: un componente que devuelve `null` si no hay mensaje, `setTimeout` para borrarlo y `.catch` para los errores.
- **API externa**: `Object.values` para recorrer un objeto y renderizado según la cantidad de resultados.

### Decisiones que tomamos y por qué
- **El estado se queda en `App`**: los componentes solo reciben datos y funciones por props.
- **2.15**: `find` para la persona repetida, porque necesito el objeto completo para actualizarlo.
- **2.17**: si el PUT falla, se saca a la persona de la lista, porque ya no existe en el servidor.
- **Puerto 3002 para json-server**: el 3001 lo ocupa otro proyecto.

### Cómo usé la IA
- Explicó cada sección con analogías y me hizo preguntas antes de escribir.
- 2.1 a 2.9: los escribí yo con pistas, y en algunos pasos la IA pegó lo que le mandé.
- **Escritos por la IA**: el 2.10 completo, partes del 2.11, 2.13, 2.14 y 2.15, el CSS y su import del 2.16, el `.catch` del 2.17, el paso 5 del 2.18 y el 2.19 completo.
- Repetí 2a y 2b en una carpeta de práctica; 2c y 2d quedaron a medias.
- No hice el 2.20 (opcional, necesita una clave de API).

### Qué practicar
- Escribir sin ayuda la cadena servicio → handler en `App` → prop → botón.
- Terminar la práctica de 2d (el `update`).

---

## Sesión 5 — 29 de noviembre al 1 de diciembre de 2026: parte 3 completa (3.1 a 3.22)

### Conceptos que aprendí
- **Node y Express**: JavaScript en el servidor. Orden de un backend: traer, crear, datos, rutas y abrir el puerto.
- **Rutas**: método + dirección + función. `request.params` trae el id de la URL y `request.body` los datos enviados.
- **`response.json` vs `response.send`**: datos para un programa o texto para una persona. `return` no responde; `response` sí.
- **Códigos HTTP**: 200, 201 creado, 204 sin contenido, 400 culpa del que pide, 404 no existe, 500 culpa del servidor.
- **Callback**: una función que se entrega para que otra la ejecute después (`app.listen`, `setTimeout`, `.then`).
- **Middleware**: funciones en fila antes de las rutas (`express.json`, `morgan`, `cors`). Express las recorre de arriba hacia abajo.
- **CORS y proxy**: el navegador bloquea otros puertos; `cors` da permiso y el proxy de Vite desvía `/api`.
- **Desplegar**: Render toma el código de GitHub; el puerto viene de `process.env.PORT`; el frontend se empaca con `npm run build` y se sirve con `express.static('dist')`.
- **MongoDB y Mongoose**: documentos (fichas) en colecciones (cajones). Esquema = formulario, modelo = archivero. `Person` se guarda en `people`.
- **`.env` y dotenv**: la clave va en `.env`, que está en `.gitignore`; en Render se pone como variable de entorno.
- **`process.argv`**: las palabras del comando, contando desde 0.
- **Promesas**: lo que trae la base solo existe dentro del `.then`, en el parámetro de la flecha.
- **Middleware de errores**: `.catch(error => next(error))` y una sola oficina al final que mira `error.name` (`CastError`, `ValidationError`).
- **Ver errores**: `console.log(error.name, error.message)` en un `.catch`; se ve en la terminal del backend o en la consola del navegador.
- **Validación**: reglas en el esquema (`minLength`, `required`, `validate` con regex). El frontend muestra `error.response.data.error`.
- **ESLint**: corrector de código; `--fix` arregla el estilo y lo demás (como una variable sin usar) lo decido yo.

### Decisiones que tomamos y por qué
- **Frontend copiado a `part3/phonebook-frontend`**: para no tocar la parte 2 ya entregada.
- **Puerto 3004**: el 3001 está ocupado.
- **`baseUrl` relativa** (`/api/persons`): frontend y backend viven en la misma dirección en internet.
- **Reglas en el modelo y errores en la oficina**: así una regla nueva solo cambia un archivo.
- **La contraseña nunca en el código ni en el chat**: solo en `.env`, en el comando o en Render.

### Cómo usé la IA
- Explicó cada concepto con analogías y me hizo preguntas antes de cada ejercicio; los razonamientos fueron míos.
- **Escritos por mí** (con correcciones de detalles): 3.1 a 3.6, el 3.7, la conexión de `mongo.js`, la ruta GET con `Person.find` del 3.13, el POST del 3.14, el DELETE del 3.15, las primeras líneas del PUT del 3.17 y el `.catch` del POST del 3.19. Rehice solo el 3.1 y el 3.2 desde un archivo vacío.
- **Rehechos por mí después de que la IA los escribiera**: la ruta GET `/api/persons/:id` del 3.18, escrita línea por línea en una carpeta de práctica, y la ruta PUT del 3.17, escrita por mí después de ver la solución explicada (la IA corrigió llaves, el `:id` de la dirección y el `return` del 404). También el `errorHandler` del 3.16, que escribí desde cero en la carpeta de práctica a partir de los pasos en español (la IA me señaló que faltaba `.json(...)` para enviar la respuesta). Y el `.catch` del POST en el frontend (3.19): lo escribí en la carpeta de práctica mostrando `error.response.data.error` con un `alert` (la IA me recordó el punto antes de `.catch` y la función flecha).
- **Configuración**: la de Mongoose (`models/person.js` y las reglas de validación), ESLint, el proxy de Vite, el cambio de `PORT` y las líneas de morgan del 3.8 las tomé de la documentación con ayuda de la IA, y me explicó qué hace cada línea.
- **Escritos por la IA** (pendientes de rehacer yo): la línea del `response.send` del 3.2, el README, la parte C de `mongo.js` y la corrección de `idEliminado`.
- La cuenta de Atlas, el usuario, el acceso de red, la variable en Render y los commits los hice yo.

### Qué practicar
- Escribir una ruta completa con `findById`, `.then`, 404 y `.catch` sin mirar.
- Usar el resultado del `.then` por su nombre, sin volver a llamar a la base.
- Escribir el código en el archivo, no en el chat.
- Antes de cada commit del backend: `npm run lint -- --fix`.

### Pendiente para la próxima sesión
- Enviar la parte 3 (3.1 a 3.22) con las horas reales.
- Empezar la parte 4: faltan 11 ejercicios para el mínimo del certificado.

---

## Sesión 6 — diciembre de 2026 (hasta el 10): parte 4, del 4.1 al 4.7

### Conceptos que aprendí
- **Módulos**: cada archivo hace una sola cosa. `module.exports = { a, b }` exporta varias cosas; un solo `module.exports` por archivo y al final. Con `"type": "commonjs"` se usa `require`, no `import`/`export default`.
- **Rutas relativas**: `./` es la misma carpeta y `../` la carpeta de arriba. Las rutas web (`/api/blogs`) no llevan puntos.
- **Estructura del backend**: `index.js` solo abre el puerto; `app.js` arma la app; `utils/config.js` (variables de entorno), `utils/logger.js` (mensajes), `utils/middleware.js` (404 y errores), `models/` (esquemas) y `controllers/` (rutas).
- **`express.Router()`**: dentro del router las rutas son `'/'` y `'/:id'`; el prefijo `/api/blogs` se pone en `app.use`.
- **Tests con `node:test`**: `test` prueba una cosa, `describe` agrupa tests de la misma función. Patrón Arrange / Act / Assert.
- **`assert.strictEqual` vs `assert.deepStrictEqual`**: el primero compara números y textos ("¿es el mismo?"); el segundo compara objetos campo por campo ("¿tiene el mismo contenido?").
- **El valor esperado lo calculo yo**, como la pauta de una prueba; si lo calculara la función, el test siempre pasaría.
- **Leer un test que falla**: `+ actual` es lo que devolvió la función y `- expected` lo que yo esperaba.
- **`reduce`**: con valor inicial (`0`) para sumar; sin valor inicial parte con el primer elemento (para comparar).
- **Ternario**: `condición ? siSí : siNo`, un `if/else` en una línea.
- **Objeto como hoja de conteo**: `conteo[blog.author]` con corchetes cuando la llave cambia; si no existe da `undefined`, y `undefined + 1` da `NaN`.
- **`let` vs `const`**: `let` cuando el valor se reemplaza (un récord); `const` cuando es siempre la misma cosa, aunque se le escriba adentro.

### Decisiones que tomamos y por qué
- **Puerto 3004 y base `bloglistApp`** con su propio `.env`, que no se sube a GitHub.
- **Tests en `tests/list_helper.test.js` y funciones en `utils/list_helper.js`**, separados como pide el curso.
- **Con el hotspot del celular Atlas no conecta** (`queryTxt ETIMEOUT`, problema de DNS); con Wi-Fi sí.

### Cómo usé la IA
- Explicó cada concepto con analogías y me hizo preguntas antes de cada ejercicio; los algoritmos los diseñé yo en español (el "más alto del curso" y el "vocal de mesa").
- **Escritos por mí** (con pistas y correcciones de detalles): `logger.js`, `config.js`, `index.js`, `middleware.js` (404 y `errorHandler`), `models/blog.js`, `controllers/blogs.js`, la mayor parte de `app.js` y el `.rest` del 4.1-4.2; `dummy` (4.3), `totalLikes` y sus 3 tests (4.4), `favoriteBlog` (4.5), el test de `mostBlogs` (4.6, copiando el de `favoriteBlog` y cambiando 3 cosas), `mostLikes` y su test (4.7, copiando `mostBlogs` y cambiando lo necesario).
- **Rehechos por mí después de que la IA los escribiera**: el cuerpo del test de `dummy` (4.3) y el test de `favoriteBlog` (4.5), que la IA corrigió (cierre que sobraba, la `S` de `deepStrictEqual` y el objeto esperado) y después reescribí yo.
- **Configuración**: los scripts `start` y `dev` del `package.json` y el bloque de conexión a Mongo de `app.js` (la IA lo mostró primero; lo reescribí corrigiendo 3 errores). La configuración la tomé de la documentación con ayuda de la IA, y me explicó qué hace cada línea.
- **Escritos por la IA** (pendientes de rehacer yo): la función `mostBlogs` completa (4.6: el conteo con `forEach` y el ganador con `let`). Yo la expliqué línea por línea.
- Los commits los hice yo.

### Qué practicar
- Escribir `mostBlogs` sin mirar.
- Escribir un test desde cero, sin copiar otro.
- Escribir el código directo en el archivo y guardar antes de pedir revisión.

### Pendiente para la próxima sesión
- Seguir con el 4.8 (tests de la API con supertest y `async/await`): faltan 4 ejercicios (hasta el 4.11) para el mínimo del certificado.

---

## Sesión 7 — 11 al 14 de diciembre de 2026: parte 4, del 4.8 al 4.11

### Conceptos que aprendí
- **`NODE_ENV`**: dice en qué ambiente corre la app (`development`, `test`, `production`). Se pone en los scripts del `package.json`.
- **Base de datos de test aparte** (`testbloglistApp`): los tests borran datos, así que nunca se corren contra la base real. `config.js` elige la base con un ternario según `NODE_ENV`. Las variables siempre se leen con `process.env.`.
- **supertest**: `supertest(app)` prueba la API sin abrir el puerto (por eso `app.js` no hace `listen`). `.get()` / `.post().send(objeto)`, `.expect(200)` / `.expect(201)`, `.expect('Content-Type', /application\/json/)` y `response.body`.
- **`beforeEach` y `after`**: `beforeEach` deja la base igual antes de cada test (borra y carga `blogsIniciales`); solo hace falta cuando los tests comparten algo externo, como la base. `after` cierra la conexión a Mongo al final.
- **`async/await`**: `async` es el "cartel" que permite usar `await` adentro; `await` espera y entrega el valor real en vez de la promesa. Reemplaza el `.then`.
- **Express 5 atrapa los errores de las rutas `async`** y los manda al `errorHandler`, así que ya no hace falta `.catch(error => next(error))`.
- **Tests independientes**: cada test hace su propia petición. Para comprobar que un test sirve, rompo el código a propósito y lo veo fallar (4.9 con `toJSON`, 4.11 antes del default).
- **`assert.ok`** para "existe" y **`strictEqual(x, undefined)`** para "no existe".
- **Guardar la respuesta**: `const response = await api.post(...)`; si no la asigno a una variable, se pierde.
- **Valor por defecto en Mongoose**: `likes: { type: Number, default: 0 }`. Las `{ }` juntan el tipo y el default; si el cliente manda `likes`, se respeta.
- **TDD**: primero el test (🔴 falla), después el código (🟢 pasa).
- **Propiedad**: cada par `clave: valor` de un objeto.

### Decisiones que tomamos y por qué
- **`TEST_MONGODB_URI` en el `.env`**, apuntando a `testbloglistApp`, para no tocar los datos reales.
- **`supertest` en `devDependencies`**: solo se usa para probar, no en producción.
- **Antes de cada ejercicio, primero la materia** y después la práctica.
- **Escribir el código desde cero**: la IA me da los pasos en español, no esqueletos de código.

### Cómo usé la IA
- Me pasó la materia de la parte 4b en temas cortos, con analogías y preguntas antes de cada ejercicio.
- **Escritos por mí** (con pistas y correcciones de detalles): `TEST_MONGODB_URI` y el ternario de `config.js` (la IA me recordó el `process.env.`); `blogsIniciales`, `beforeEach`, `after` y el test del 4.8; el GET con `async/await` (4.8); el test de `id` / `_id` del 4.9 (a partir de un esqueleto que me dio la IA); el test del POST del 4.10, desde cero (la IA arregló la sangría, una letra que sobraba y borró un bloque duplicado que pegué por error); el POST con `async/await` del 4.10 (la IA me dio la versión final con el `})` que faltaba); el test del 4.11 (copié el del 4.10 y lo cambié; la IA me mostró el `const response =`); el `default: 0` del schema (4.11).
- **Configuración**: los scripts con `NODE_ENV` del `package.json` y los `require` de `tests/blog_api.test.js`. La configuración la tomé de la documentación con ayuda de la IA, y me explicó qué hace cada línea.
- Los commits del 4.8 al 4.11 los hice yo.

### Qué practicar
- Escribir un test de supertest sin mirar otro (petición, `expect` y `assert`).
- Acordarme de guardar la respuesta en una variable (`const response =`).
- Cerrar bien las funciones: `})` cierra la flecha **y** el paréntesis del `post(` / `test(`.
- Pegar el código en el archivo y guardar (Cmd + S) antes de pedir revisión.

### Pendiente para la próxima sesión
- Llegué a los 72 ejercicios (mínimo del certificado). Falta entregar la parte 4 en Full Stack Open, o seguir con el 4.12.

---

## Sesión 8 — 14 al 28 de diciembre de 2026: resto de la parte 4 (4.12 a 4.23) y parte 5 completa (5.1 a 5.31)

### Conceptos que aprendí
- **Validaciones en Mongoose** (`required`, `minlength`, `unique`) y el error `E11000` del usuario repetido, atrapado en el `errorHandler`.
- **Contraseñas con bcrypt**: se guarda el hash, nunca la contraseña. `passwordHash` no sale en el JSON.
- **Relaciones entre colecciones**: el blog guarda el `id` de su usuario, y `populate` lo cambia por el objeto completo. Si un dato llega incompleto, se arregla en quien lo manda (el backend).
- **Token (la pulsera)**: `jwt.sign` lo crea en el login y `jwt.verify` lo revisa. Viaja en `Authorization: Bearer <token>`.
- **Middleware** `tokenExtractor` y `userExtractor` (el guardia que pone el sticker): sacan el token y el usuario antes de llegar a la ruta.
- **Solo el dueño borra**: comparar `blog.user.toString()` con `user._id.toString()`.
- **Frontend con login**: axios con `setToken`, `localStorage` (el casillero), `try/catch` (la red del trapecista) y notificaciones con `setTimeout`.
- **Componentes**: `props.children`, el `Desplegable`, refs con `useImperativeHandle` (el control remoto), y el estado que vive donde se usa (el mesero y la campanita).
- **`map` cambia, `filter` saca y `sort` ordena** (sobre una copia `[...blogs]`).
- **Tests de componentes** con Vitest y Testing Library: `render`, `getByText` / `queryByText`, `userEvent` y la función espía `vi.fn()`.
- **Tests end-to-end** con Playwright: `page` hace lo que haría una persona y `request` habla directo con el backend para preparar. Los `beforeEach` se suman como muñecas rusas.
- **React Router**: `BrowserRouter`, `Routes`, `Route`, `Link`, `useNavigate` (ir a otra página desde el código) y `useParams` (leer el `:id` de la dirección). Los hooks de React empiezan con `use`.
- **styled-components**: componentes que ya traen su CSS, con props `$transitorias` (`$peligro`, `$tipo`).

### Decisiones que tomamos y por qué
- **Backend en modo test** (`npm run start:test`) con la ruta `/api/testing/reset` montada **solo** si `NODE_ENV` es `test`, para que nadie pueda borrar la base real.
- **Los e2e en un proyecto aparte** (`part5/bloglist-e2e`) y de a uno (`workers: 1`), porque comparten la base.
- **Populate en el PUT y en el POST del backend**: lo encontraron los tests (el nombre desaparecía después del like y el botón remove no aparecía después de crear).
- **Labels en los formularios**: ayudan a los tests (`getByLabel`) y a los lectores de pantalla.
- **styled-components** en vez de MaterialUI, por ser más liviano.
- **Desde el 5.17, yo escribo primero los pasos en español** y después el código.

### Cómo usé la IA
- Me pasó la materia en temas cortos, con analogías, y una mini prueba después de cada ejercicio.
- **Escritos por mí** (con pistas y correcciones de detalles):
  - Parte 4: los 2 tests de campos que faltan del 4.12 (el de `title` sin copiar otro) y el `required`; el test del DELETE (4.13); `models/user.js` (4.15, después de ver la versión de la IA); las validaciones del usuario, el `if` del password y los 3 tests de `user_api.test.js` (4.16); los campos `user`/`blogs` de los modelos y `usersIniciales` en el `beforeEach` (4.17); `login.js` reescrito desde cero en el chat (4.18) y el `SECRET`; el caso `JsonWebTokenError` y el `findById` del token (4.19); los pasos 1 a 3 del DELETE del dueño (4.21).
  - Parte 5: `services/login.js`, los estados y `handleLogin` (5.1); `localStorage` y logout (5.2); `Notification.jsx` y el `try/catch` (5.4); `Desplegable.jsx` y los pasos de refs (5.5); `services` update y la copia `{ ...blog }` del like (5.8); la cadena del `populate` del PUT (5.9, la pegó la IA); el `sort` (5.10, solo); `services` remove y la lógica de `borrarBlog` (5.11); el test del 5.14 casi entero; el espía del 5.15; los e2e 5.17, el login fallido del 5.18, el 5.19 entero y el 5.23 (la IA lo pegó en el archivo); los `<label>` del login y el `className="blog"`; `BrowserRouter` y `useNavigate` (5.24); el inicio de `BlogView.jsx` (5.25).
- **Escritos por la IA a mi pedido** (pendientes de rehacer yo):
  - Parte 4: el test del PUT (4.14); el populate del GET de usuarios (4.17, después lo reescribí a mano); `tokenExtractor` (4.20); el `if` del dueño con `toString()` (4.21); los cambios del `userExtractor` (4.22, los apliqué yo corrigiendo 3 errores); casi todos los `.set('Authorization')` y el test 401 sin token (4.23).
  - Parte 5: el formulario de crear blog (5.3); el mensaje verde (5.4); la versión corregida de `BlogForm.jsx` (5.6, la pegué yo); los detalles de `Blog.jsx` (5.7); el botón remove (5.11); los tests del 5.20, 5.21 y 5.22 (el 5.22 con mis pasos); la barra de navegación y las rutas (5.24); el JSX de `BlogView` (5.25); todo el 5.26.
  - **Los ejercicios 5.27 al 5.31 los escribió la IA a mi pedido, para completar la parte 5 antes de entregarla, con el compromiso de estudiarlos**: el test de `BlogView` con `MemoryRouter` (5.27), los e2e rehechos con helpers (5.28) y los estilos con styled-components (5.29 a 5.31). Me explicó cada uno.
- **Configuración** (tomada de la documentación con ayuda de la IA, que me explicó qué hace cada línea): `--test-concurrency=1`, los `.rest` de usuarios y login, preparar `bloglist-frontend`, `index.css`, ESLint, el setup de Vitest, el setup de Playwright y la ruta de reset.
- Los commits los hice yo. Parte 4 entregada el 21 de diciembre y parte 5 el 28 de diciembre: **115 ejercicios, nota 4**.

### Qué practicar
- Rehacer sin mirar los ejercicios 5.27 al 5.31 (test con `MemoryRouter`, helpers de Playwright y styled-components).
- `useParams` y `useNavigate`: cuál lee la dirección y cuál cambia de página.
- Escribir un test de Playwright desde cero (preparar con `request`, actuar con `page`, comprobar con `expect`).
- Escribir el test del PUT (4.14) y el `tokenExtractor` (4.20) sin mirar.

### Pendiente para la próxima sesión
- Terminé el curso base (partes 0 a 5). Elegir si sigo con la parte 6 (otro curso, con créditos aparte) o repaso lo pendiente de rehacer.
