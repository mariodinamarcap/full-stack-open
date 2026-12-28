# Resumen de Full Stack Open

Lo que aprendí en cada parte del curso, en teoría y en práctica. El detalle de cada sesión (y qué escribí yo y qué la IA) está en `APRENDIZAJE.md`.

## La idea central

**El recorrido de un pedido:** el frontend (React) pide con axios, el backend (Express) valida y le pregunta a la base de datos (MongoDB, con Mongoose), y el backend responde. Todo el curso cuelga de esta idea.

```
FRONTEND ──axios──▶ BACKEND ──Mongoose──▶ MONGODB
(lo que se ve)      (las reglas)          (donde se guarda)
```

---

## Parte 0: cómo funciona la web

### Teoría
- **HTTP:** el navegador pide (GET, POST) y el servidor responde con un código y datos.
- **HTML y DOM:** el HTML es el texto de la página; el DOM es el árbol que el navegador arma con él y que JavaScript puede cambiar.
- **Página tradicional vs SPA:**
  - En la tradicional, cada formulario recarga la página entera.
  - En una SPA (Single Page App), JavaScript manda los datos y actualiza la página sin recargar (`preventDefault`).
- **Diagramas de secuencia:** dibujan quién le pide qué a quién, en orden.

### Práctica
- 0.4 a 0.6: diagramas de secuencia (Mermaid) de la app de notas: nota nueva tradicional, carga de la SPA y nota nueva en la SPA.

---

## Parte 1: React básico

### Teoría
- **Componentes:** funciones que devuelven lo que se ve (JSX). Se reutilizan como piezas de Lego.
- **Props:** los datos que un componente le pasa a otro. El que recibe solo ve lo que le llega por props.
- **Desestructuración:** `({ good, neutral, bad })` abre la caja al recibirla.
- **Estado (`useState`):** guarda un dato y le avisa a React que vuelva a dibujar. Con `let` la pantalla no cambia.
- **Eventos:** `onClick` recibe una función, no el resultado de llamarla.
- **Estado o variable:** si se puede calcular con otros datos, es una variable, no un estado.
- **No mutar el estado:** se copia con `...` (objetos y listas) o `concat`.
- **Renderizado condicional:** un `return` termina la función; con `if` o ternario se elige qué mostrar.
- **Listas:** `[...votos]` copia, `Math.max(...lista)` da el mayor e `indexOf` da la posición.
- **Leer la consola:** la primera línea roja casi siempre dice qué está mal.

### Práctica
- **courseinfo:** componentes y props (cursos con partes y ejercicios).
- **unicafe:** botones con estado, estadísticas calculadas, componentes `Button` y `StatisticLine` y una tabla.
- **anecdotes:** anécdota al azar, votos en un arreglo y la más votada.

---

## Parte 2: formularios y comunicación con el servidor

### Teoría
- **`map` y `key`:** `map` convierte una lista en otra; cada elemento necesita un `key` único.
- **`filter`, `find`, `some` y `reduce`:**

  | Método | Devuelve |
  |---|---|
  | `filter` | Una lista |
  | `find` | Un elemento (o `undefined`) |
  | `some` | Sí o no |
  | `reduce` | Un solo valor |

- **Módulos:** `export default` en un archivo, `import` en otro, con la ruta relativa `./`.
- **Formularios controlados:** `value` + `onChange`, y `event.preventDefault()` en el `onSubmit`.
- **El estado vive en `App`** y baja por props, junto con las funciones que lo cambian.
- **json-server:** un servidor de prueba que usa un archivo `db.json`.
- **axios y promesas:** axios pide datos al servidor y la respuesta se espera con `.then`.
- **`useEffect` con `[]`:** pide los datos una sola vez, al cargar la página.
- **REST:**

  | Método | Para qué |
  |---|---|
  | GET | Ver |
  | POST | Crear |
  | PUT | Reemplazar |
  | DELETE | Borrar |

  El id va en la URL.
- **Servicios (`services/`):** el "mensajero" que habla con el servidor y devuelve solo `response.data`.
- **Copiar un objeto cambiando un campo:** `{ ...persona, number: nuevo }`.
- **Notificaciones:** un componente que devuelve `null` si no hay mensaje, `setTimeout` para borrarlo y `.catch` para los errores.
- **API externa:** `Object.values` para recorrer un objeto, y mostrar distinto según cuántos resultados hay.

### Práctica
- **courseinfo:** varios cursos con `map` y un total con `reduce`.
- **phonebook:** agregar, filtrar, guardar en json-server, borrar, actualizar el número y mostrar mensajes de éxito y error.
- **countries:** buscador de países con una API externa.

---

## Parte 3: el backend con Node y Express

### Teoría
- **Node:** JavaScript fuera del navegador (por eso no existe `document`).
- **Express:** un servidor que escucha en un puerto. El orden es traer, crear la app, rutas y abrir el puerto.
- **Rutas:** método + dirección + función.
  - `request.params`: el id de la URL.
  - `request.body`: los datos enviados.
- **`response.json` vs `response.send`:** datos para un programa o texto para una persona.
- **Códigos HTTP:**

  | Código | Significa |
  |---|---|
  | 200 | OK |
  | 201 | Creado |
  | 204 | Sin contenido |
  | 400 | Culpa del que pide |
  | 404 | No existe |
  | 500 | Culpa del servidor |

- **Callback:** una función que se entrega para que otra la ejecute después (`app.listen`, `setTimeout`, `.then`).
- **Middleware:** funciones en fila antes de las rutas (`express.json`, `morgan`, `cors`). Responden o llaman a `next()`.
- **CORS y proxy:** el navegador bloquea otros puertos; `cors` da permiso y el proxy de Vite desvía `/api` al backend.
- **Desplegar en Render:** el puerto viene de `process.env.PORT`; el frontend se empaca con `npm run build` y se sirve con `express.static('dist')`.
- **MongoDB y Mongoose:**
  - Documentos (fichas) dentro de colecciones (cajones).
  - Esquema = formulario; modelo = archivero.
- **`.env` y dotenv:** la clave de la base va en `.env`, que está en `.gitignore`. Nunca en el código ni en el chat.
- **Middleware de errores:** una sola "oficina" al final que mira `error.name` (`CastError`, `ValidationError`).
- **Validación en el esquema:** `required`, `minLength` y `validate` con regex. El frontend muestra `error.response.data.error`.
- **ESLint:** corrector de código; `--fix` arregla el estilo.

### Práctica
- **phonebook-backend:**
  - API REST completa (GET, POST, DELETE, PUT) con Express.
  - Guardada en MongoDB Atlas, con validaciones y manejo de errores.
  - Desplegada en Render, sirviendo el frontend.
- **phonebook-frontend:** el frontend de la parte 2 conectado al backend real.

---

## Parte 4: probar el backend, usuarios y tokens

### Teoría
- **Estructura del backend:** cada archivo hace una sola cosa.
  - `index.js` abre el puerto; `app.js` arma la app.
  - `utils/` (config, logger, middleware), `models/` (esquemas) y `controllers/` (rutas).
- **`express.Router()`:** las rutas del router son `'/'` y `'/:id'`; el prefijo va en `app.use`.
- **Tests con `node:test`:**
  - `test` y `describe`, siguiendo Arrange / Act / Assert.
  - `strictEqual` compara valores; `deepStrictEqual` compara objetos.
  - El valor esperado lo calculo yo, nunca la función.
  - Para saber si un test sirve, rompo el código a propósito y lo veo fallar.
  - En un test de "falla X", solo debe fallar X.
- **`NODE_ENV` y base de test aparte:** los tests borran datos, así que nunca van contra la base real.
- **supertest:** prueba la API sin abrir el puerto.
  - `.get()` / `.post().send()`, `.set()` para headers y `.expect(código)`.
- **`beforeEach` y `after`:** dejan la base igual antes de cada test y cierran la conexión al final.
- **`--test-concurrency=1`:** corre los archivos de test uno por uno, para que no se pisen en la misma base.
- **`async/await`:** reemplaza el `.then`. Express 5 atrapa los errores de las rutas `async` solo.
- **`findByIdAndDelete` y `findByIdAndUpdate`** (con `{ new: true }` para recibir la versión nueva).
- **Usuarios y contraseñas:**
  - `bcrypt.hash` guarda un hash, no la contraseña.
  - El hash es de un solo sentido, como el jugo de una fruta.
  - `bcrypt.compare` revisa la contraseña en el login.
- **Validar antes del hash:** el largo de la contraseña se revisa en el controlador, porque el esquema solo ve el hash.
- **`unique` y E11000:** un username repetido lo detecta MongoDB, y el errorHandler responde 400.
- **Relaciones:** `ref: 'User'` y `ref: 'Blog'`, e ids guardados en los dos lados.
- **`populate`:** cambia los ids por los datos reales; el `1` dice qué campos traer.
- **`_id` vs `id`:** dentro del servidor es `_id`; el `toJSON` crea `id` solo para la respuesta.
- **Autenticación con token (JWT):**
  - El login entrega una "pulsera" firmada (`jwt.sign` con el `SECRET` del `.env`).
  - Cada pedido la muestra en `Authorization: Bearer <token>`.
  - El servidor la revisa con `jwt.verify`.
- **Autenticación vs autorización:** "¿quién eres?" vs "¿puedes hacer esto?". Por ejemplo, solo el dueño borra su blog.
- **401:** no sé quién eres. El login responde el mismo mensaje si falla el usuario o la contraseña, para no dar pistas.
- **Middlewares propios:**
  - `tokenExtractor` saca el token y lo deja en `request.token`.
  - `userExtractor` revisa el token, busca al usuario y lo deja en `request.user`. Se pone solo en las rutas que lo necesitan.
- **No repetirse (DRY):** el código que se repite se mueve a una función o middleware, igual que un componente en React.

### Práctica
- **bloglist (backend):**
  - API de blogs con CRUD completo.
  - Funciones de ayuda con tests (`totalLikes`, `favoriteBlog`, `mostBlogs`, `mostLikes`).
  - Tests de la API con supertest.
  - Usuarios con contraseña encriptada y validaciones.
  - Blogs conectados a su usuario (`populate`).
  - Login con JWT; crear y borrar blogs solo con token, y borrar solo el dueño.
  - Tests que mandan el token.

---

## Parte 5: el frontend de la app de blogs

### Teoría: 5a, login en el frontend
- **Frontend y backend son 2 programas** que corren al mismo tiempo, en 2 terminales:
  - el comedor: React, puerto 5173;
  - la cocina: Express, puerto 3004.
- **Proxy de Vite:** todo lo que empieza con `/api` se reenvía al backend.
- **axios habla con el backend; Mongoose habla con la base.** El frontend nunca toca la base directo (por seguridad).
- **Formulario de login:** 3 estados (`username`, `password`, `user`) y `handleLogin` con `preventDefault` + `await`.
- **Elegir pantalla con el estado:** `user === null ? formulario : blogs`. Al cambiar el estado, React redibuja solo.
- **`<input>` y `<button type="submit">`:** el navegador dibuja los campos; el botón envía el formulario.
- **Lo que va dentro de un `map` se repite** una vez por cada elemento.
- **`localStorage`:** el "casillero" del navegador, que sobrevive a las recargas.
  - `setItem` guarda, `getItem` lee y `removeItem` borra.
  - Solo guarda texto: `JSON.stringify` para guardar y `JSON.parse` para leer.
- **Logout:** hay que vaciar el casillero **y** el estado.
- **`onClick={funcion}`**: se pasa la función, no se ejecuta. Con `funcion()` se ejecutaría al dibujar.
- **El mensajero con pulsera:** `let token`, `setToken` y `create` con `config = { headers: { Authorization: token } }`.
- **`setToken` va en 2 lugares:** en el login y en el `useEffect` del casillero, porque al recargar se vacía.
- **`concat`** agrega el blog nuevo a la lista sin recargar.
- **Método para escribir una función:** ¿cuál es su trabajo? ¿qué recibe? ¿qué devuelve? Después busco un patrón parecido que ya conozco.
- **`try/catch`:** la "red del trapecista". Intenta algo y, si falla (por ejemplo, un login con clave mala), lo atrapa para avisar. `catch { }` sin `(error)` cuando no necesito mirar el error.
- **Notificaciones:** 3 piezas.
  - Un **estado** que guarda `{ message, type }` o `null`.
  - Un **componente** que dibuja el mensaje, o nada si es `null`.
  - **`setTimeout`**, que lo borra a los 5 segundos.
- **`message` y `type` son nombres inventados:** `App` los escribe y el componente los lee, así que tienen que llamarse igual en los dos lados.
- **`const algo = await xxxService.yyy()`** guarda lo que respondió el backend. Para saber qué trae, miro el `response.json(...)` de esa ruta.
- **CSS:** el punto (`.error`) significa "clase"; `padding` es el espacio de adentro y `margin` el de afuera. El `type` tiene que llamarse igual que la clase.

### Teoría: 5b, componentes, refs, likes y borrar
- **Las 6 preguntas para crear un componente:** ¿cómo se llama? ¿qué recibe? ¿qué recuerda (estado)? ¿qué se ve siempre? ¿qué se ve solo a veces? ¿quién lo usa?
- **`props.children`:** lo que va **entre** `<Componente>` y `</Componente>`. La caja no sabe qué regalo lleva: se lo pongo al usarla.
- **Props con nombre:** el nombre y el valor los invento al usar el componente (`textoBoton="..."`), y el componente los lee con el mismo nombre.
- **`style={{ display: 'none' }}`** esconde algo. Con dos ternarios opuestos, cuando uno se ve el otro se esconde.
- **`setAbierto(!abierto)`** da vuelta el interruptor; `!` significa "lo contrario".
- **Refs, el control remoto:** para que `App` apriete una función de un componente desde afuera.
  - `useRef()` crea el control, y `ref={...}` se lo entrega al componente.
  - `useImperativeHandle(props.ref, () => ({ funcion }))` conecta la función al control.
  - `miRef.current.funcion()` la aprieta.
- **El estado vive donde se usa:** el formulario guarda sus propios campos (el mesero) y le avisa a `App` con una función por props (la campanita).
- **Llaves o no llaves:** un componente recibe una **caja** de props, así que va con llaves: `({ blog })`. Una función normal recibe el dato directo: `(blog)`.
- **Cada componente tiene su propio estado:** como las habitaciones de un hotel, cada una con su luz.
- **`&&`** muestra algo **solo si** se cumple una condición. **`?.`** evita que la app se caiga si un dato no existe.
- **PUT** actualiza algo que ya existe. `{ ...blog, likes: blog.likes + 1 }` copia y cambia un campo.
- **`map` cambia** un elemento de la lista; **`filter` saca** uno.
- **Modo detective:** sigo el dato para ver qué trae en cada momento. Si un dato llega mal, lo arreglo en **quien lo manda** (el backend), no en quien lo recibe.
- **`sort((a, b) => b.likes - a.likes)`** ordena de mayor a menor, y `[...blogs]` hace una copia para no mutar el estado.
- **`window.confirm`** pregunta sí o no y devuelve `true` o `false`.
- **Lo que viene de React** (`use...`, `children`, `.current`) tiene nombre fijo; lo que invento yo puede ir en español.
- **ESLint**, el corrector de código:
  - `npm run lint` revisa, y `npm run lint -- --fix` arregla solo lo de estilo.
  - Lo que no arregla solo (una variable sin usar), lo decido yo.
  - Después de pegar código, corro el `--fix`.

### Teoría: 5c, tests de componentes React
- **¿Por qué tests separados?** El backend y el frontend se rompen cada uno por su lado; probarlos aparte dice al tiro dónde está el error.
- **Un ensayo de teatro:**
  - **Vitest** es el árbitro (corre los tests).
  - **jsdom** es el escenario (un navegador de mentira).
  - **Testing Library** son los ojos (dibuja y busca).
  - **user-event** son las manos (clic y escribir).
- **Los 3 pasos de siempre:** preparar (`render`), actuar (clic o escribir) y comprobar (`expect`).
- **Buscar en la pantalla:**

  | Si algo… | Uso | Y compruebo con |
  |---|---|---|
  | **tiene que estar** | `getByText` (si no lo encuentra, falla) | `toBeInTheDocument()` |
  | **no tiene que estar** | `queryByText` (si no lo encuentra, da `null`) | `toBeNull()` |

- **`{ exact: false }`:** basta con que el texto esté **adentro**.
- **En el test no hay `App`:** le paso al componente **todas** las props que usa, aunque sean de mentira (como la utilería del teatro).
- **Hacer clic:** `const user = userEvent.setup()` y `await user.click(boton)`. El test es `async`.
- **Escribir:** `await user.type(campo, 'texto')`. `getAllByRole('textbox')` da la lista de campos, y elijo uno con su posición (`campos[0]`).
- **La función espía:** `vi.fn()` no hace nada, pero anota cada llamada.
  - `espia.mock.calls` es su libreta; `toHaveLength(2)` cuenta las llamadas.
  - `espia.mock.calls[0][0]` es el primer dato de la primera llamada.

### Teoría: 5d, tests end-to-end con Playwright
- **Los 3 tipos de test:**

  | Tipo | Prueba | 🚗 |
  |---|---|---|
  | Backend (parte 4) | La API sola | El motor |
  | Componentes (5c) | Un componente solo | El tablero |
  | End-to-end (5d) | Toda la app junta, como una persona | La prueba de manejo |

- **Playwright** es un robot que maneja un navegador **de verdad**, con el frontend, el backend y la base prendidos.
- **La preparación:**
  - Un proyecto **aparte** para el robot (`bloglist-e2e`), con `npm test` y `npm run test:report`.
  - El backend en **modo test** (`npm run start:test`): usa la base de test y tiene la ruta `POST /api/testing/reset`, que vacía la base.
  - La ruta de reset se conecta **solo** si `NODE_ENV` es `test`; si existiera en la app real, cualquiera podría borrar todo.
  - Los tests corren **de a uno** (`workers: 1`), porque comparten la misma base.
  - Si el backend arrancó sin internet, queda sin base: hay que reiniciarlo.
- **`page` y `request`:**
  - `page` es la pestaña: hace lo que haría una persona en la pantalla.
  - `request` habla **directo** con el backend, para **preparar** (vaciar la base, crear usuarios o blogs).
- **Buscar en la pantalla:**
  - `getByText('texto')` busca por lo que dice (alcanza con que lo contenga).
  - `getByRole('button', { name: 'login' })` busca por tipo de elemento y su nombre.
  - `getByLabel('username')` busca un campo por su `<label>`. El `<label>` también ayuda en la app real: el clic en la palabra lleva al campo, y sirve a los lectores de pantalla.
  - `page.locator('.blog')` busca por clase; `.nth(0)` elige el primero.
- **Actuar:** `page.goto(url)`, `.fill('texto')`, `.click()` y `page.reload()`.
- **Comprobar:**
  - `await expect(...).toBeVisible()` (se ve) y `.not.toBeVisible()` (no se ve).
  - `toContainText('...')` (contiene ese texto).
  - `toBeVisible` revisa que **se vea**, no solo que exista.
- **`await` en todo:** en un navegador real las cosas tardan; Playwright espera unos segundos antes de dar algo por fallado. `.waitFor()` solo espera, sin comprobar.
- **Los `beforeEach` se suman, de afuera hacia adentro**, como muñecas rusas: `Blog app` (vaciar, crear usuario, abrir la app) → `When logged in` (login) → `and a blog exists` (crear un blog).
- **Un `describe` dentro de otro** comparte el `beforeEach` de afuera; si queda afuera, sus tests empiezan sin nada.
- **Ventanitas del navegador:** `page.on('dialog', dialog => dialog.accept())` va **antes** del clic; si no, Playwright las cancela solo.
- **Login por el backend:** `request.post('/api/login')`, `const { token } = await respuesta.json()` y después `headers: { Authorization: \`Bearer ${token}\` }`.
- **Preparar por el camino rápido, comprobar como una persona.**
- **Un buen test busca algo que solo es verdad si la cosa funcionó:** `'likes 1'` y no `'likes'`; apretar view antes de revisar que no hay remove; crear los blogs desordenados.
- **El robot se fija hasta en el mínimo detalle:** busca exactamente lo que dice la pantalla, sin adivinar ni traducir.
- **Los tests end-to-end encuentran bugs reales:** el POST del backend no hacía populate, y el botón remove no aparecía hasta recargar.

### Teoría: 5e, React Router y estilos
- **React Router, el centro comercial:** una sola app con varias "tiendas" (páginas), sin recargar el navegador.
  - `BrowserRouter` envuelve la app en `main.jsx` (el edificio).
  - `Routes` y `Route path="/..." element={...}` dicen qué se ve en cada dirección (el directorio de tiendas).
  - `Link to="/..."` es el letrero que lleva a otra página, sin recargar.
  - La barra de navegación va **fuera** de `Routes`, para que se vea en todas las páginas.
- **`useNavigate`, el guardia que te acompaña:** `const navigate = useNavigate()` y `navigate('/')` cambian de página desde el código (después del login, logout, crear o borrar).
- **Ruta con parámetro:** `path="/blogs/:id"`. El `:id` es un hueco que se llena con la dirección.
  - `useParams().id` lo lee (como `request.params.id` en el backend).
  - Con `find` busco el blog, y `if (!blog) return null` mientras todavía no llega.
- **Los hooks de React empiezan con `use`:** `useState` recuerda, `useNavigate` mueve y `useParams` lee la dirección.
- **Tests con rutas:** un componente que usa `useParams` necesita un router. En el test se usa `MemoryRouter` con `initialEntries={['/blogs/123']}` (una dirección de mentira).
- **styled-components:** `const Boton = styled.button\`...\`` crea un componente que ya trae su CSS.
  - Se usan igual que una etiqueta: `<Boton>like</Boton>`.
  - Las props con `$` (`$peligro`, `$tipo`) solo sirven para el estilo y no llegan al HTML.
  - Los estilos viven juntos en `components/estilos.js`.

### Práctica
- **bloglist-frontend:**
  - 5.1: login.
  - 5.2: recordar el login y logout.
  - 5.3: crear blogs con el token.
  - 5.4: mensajes de éxito y error.
  - 5.5: el formulario de crear blog se abre y se cierra (`Desplegable`).
  - 5.6: el formulario en su propio componente (`BlogForm`).
  - 5.7: ver y ocultar los detalles de cada blog.
  - 5.8: botón like.
  - 5.9: arreglar el nombre que desaparecía después de un like (populate en el PUT del backend).
  - 5.10: ordenar los blogs por likes.
  - 5.11: borrar blogs, solo el dueño.
  - 5.12: ESLint en el frontend.
  - 5.13 a 5.15: tests de `Blog` (qué se ve, al apretar view y el like con un espía).
  - 5.16: test de `BlogForm` (escribir en los campos y revisar los datos).
- **bloglist-e2e (Playwright):**
  - 5.17: se ve el formulario de login.
  - 5.18: el login correcto entra y el malo muestra el error.
  - 5.19: un usuario logueado crea un blog.
  - 5.20: dar like a un blog.
  - 5.21: el dueño borra su blog (y el arreglo del populate en el POST del backend).
  - 5.22: solo el dueño ve el botón remove.
  - 5.23: los blogs aparecen ordenados por likes.
- **React Router y estilos (5e):**
  - 5.24: rutas `/` y `/login`, con barra de navegación; después del login y logout vuelve a `/`.
  - 5.25: página de cada blog en `/blogs/:id` (`BlogView`); solo los logueados dan like.
  - 5.26: página `/create` para crear blogs; crear y borrar vuelven a `/`.
  - 5.27: tests de `BlogView` con `MemoryRouter` (sin login, no dueño y dueño).
  - 5.28: los e2e rehechos para las rutas nuevas.
  - 5.29 a 5.31: estilos con styled-components (formularios, barra, notificación y página del blog).

---

## Herramientas que uso en todo el curso

- **Git:** `git add` archivo por archivo (nunca `git add .`), `commit`, `push`. El `.env` nunca se sube.
- **Terminal:** `cd`, `cd ..`, `pwd` y `Ctrl + C` para apagar un servidor.
- **npm:** `npm install`, `npm run dev`, `npm test`, `npm test -- archivo` y `npm run lint -- --fix`. Cada comando se corre en la carpeta del proyecto que tiene su `package.json`.
- **REST Client (`.rest`):** probar la API a mano.
- **Para los tests end-to-end, 3 terminales:** el backend con `npm run start:test`, el frontend con `npm run dev` y el robot con `npm test`.
- **Consola del navegador** y pestaña Network: ver errores y pedidos.

## Lo que me tiene que quedar sí o sí

1. El recorrido de un pedido: frontend → backend → base → backend → frontend.
2. El estado manda: cambio el estado y React redibuja.
3. Los códigos 200, 201, 204, 400, 401, 404 y 500.
4. Las contraseñas se guardan como hash, y el token viaja en `Authorization: Bearer`.
5. Los secretos van en `.env`, nunca en el código, en GitHub ni en el chat.
6. Un test sirve si lo veo fallar cuando rompo el código.
7. Antes de escribir código, escribo los pasos en español y después traduzco cada pedazo.
