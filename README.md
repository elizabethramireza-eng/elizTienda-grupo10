# elizTienda · EA3

Tienda de equipos eficientes del **equipo 10** (integrante: Elizabeth Ramirez Agudelo), para la EA3 de Ingeniería Web I, IU Digital de Antioquia, 2026-2.

El proyecto tiene dos partes:

- `api/`: API REST con Node.js, Express 5 y SQLite (`node:sqlite`), organizada en capas: rutas, servicios y repositorios.
- `front/`: interfaz con Next.js 16.4.3 y React 19.2.0, exportada como sitio estático.

No se usa Docker. La base de datos se crea en `api/datos/tienda.db` y **no se sube al repositorio**.

## Requisitos

- Node.js 22.13 o superior (se probó con Node 24.11.1).
- npm (viene con Node).
- Git.

## 1. Instalar y crear la base de datos

En una terminal:

```
cd api
npm install
npm run crear-bd
```

El último comando crea `api/datos/tienda.db` con las tablas `productos`, `pedidos` y `pedido_items`, y carga 8 productos en 3 categorías (iluminación, electrodomésticos y energía solar). Debe mostrar `Productos cargados: 8`.

## 2. Ejecutar la API

Con la misma terminal, en `api/`:

```
npm run iniciar
```

Debe mostrar `API lista en http://localhost:4000`. Para probarla:

- `GET http://localhost:4000/api/productos`
- `GET http://localhost:4000/api/productos?categoria=solar`

Las pruebas completas están en `api/pruebas.http`. Se abren con la extensión **REST Client** de VS Code o con **Thunder Client**.

## 3. Instalar y ejecutar el frontend

Abre una **segunda terminal** y deja la API corriendo en la primera:

```
cd front
npm install
npm run dev
```

Abre `http://localhost:3000` en el navegador. Las páginas son:

- `/`: portada con los datos de El Niño 2026.
- `/catalogo`: filtros por categoría, búsqueda, carrito y confirmación de pedido (POST).
- `/admin`: formulario para crear productos (POST) y tabla para borrarlos (DELETE).

Si la API corre en otra dirección, crea `front/.env.local` con:

```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Para generar la versión estática:

```
npm run build
```

Se crea la carpeta `front/out/`.

## 4. Auditoría de seguridad

Ejecuta la auditoría en las dos carpetas. Ambas deben mostrar **0 vulnerabilidades critical y 0 high**:

```
cd api
npm audit

cd ../front
npm audit
```

Resultado obtenido:

- `api/`: (found 0 vulnerabilities)
- `front/`: (found 0 vulnerabilities)

Las versiones están fijadas sin `^` en los `package.json`, para que la instalación sea reproducible.

## Estructura

```
elizTienda/
├── README.md
├── .gitignore
├── css/, js/, scss/, *.html   (EA2: sitio estático)
├── api/
│   ├── package.json
│   ├── pruebas.http
│   ├── datos/                 (tienda.db se crea aquí, no se sube)
│   └── src/
│       ├── servidor.js
│       ├── bd/                (conexión, esquema y datos iniciales)
│       ├── rutas/             (HTTP: recibe y responde)
│       ├── servicios/         (reglas de negocio y validaciones)
│       └── repositorios/      (solo SQL)
└── front/
    ├── package.json
    ├── next.config.mjs
    ├── app/                   (páginas: /, /catalogo, /admin)
    ├── components/            (Encabezado, TarjetaProducto, Filtros, Carrito)
    └── lib/                   (api.js con fetch, formato.js)
```

## Reglas del proyecto

- No se usan Server Actions ni `use cache`.
- Las llamadas a la API están en `front/lib/api.js`.
- Los errores de la API llegan con un mensaje en JSON (`{ "error": "..." }`) y el frontend lo muestra.
