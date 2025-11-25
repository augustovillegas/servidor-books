# Servidor Biblioteca

API REST sencilla para gestionar libros (crear, listar, actualizar, eliminar) sobre MongoDB con Express y Mongoose.

## Tabla de contenidos
- [Características](#características)
- [Stack](#stack)
- [Requisitos](#requisitos)
- [Configuración](#configuración)
- [Ejecución](#ejecución)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Variables de entorno](#variables-de-entorno)
- [Endpoints](#endpoints)
- [Manejo de errores](#manejo-de-errores)
- [Notas y buenas prácticas](#notas-y-buenas-prácticas)

## Características
- CRUD completo de libros.
- IDs tipo UUID almacenados como `_id` string en MongoDB.
- Validación de payload en capa de servicio.
- Manejo centralizado de errores y 404.
- CORS habilitado y logging HTTP con morgan.

## Stack
- Node.js 18+ (probado con v22.14.0)
- Express 4
- Mongoose 7
- MongoDB Atlas/local

## Requisitos
- Node.js y npm instalados.
- Instancia de MongoDB accesible (URI en `.env`).

## Configuración
```bash
npm install
```

Crear un archivo `.env` en la raíz:
```env
PORT=3000
MONGO_URI=mongodb+srv://usuario:password@host/Books
```

## Ejecución
- Desarrollo: `npm run dev`
- Producción simple: `npm start`

El servidor arranca en `http://localhost:${PORT}`. Si ves `EADDRINUSE`, libera el puerto 3000 o cambia `PORT`.

## Estructura del proyecto
```
config/           # Configuración de base de datos
controllers/      # Controladores HTTP (capas finas)
middlewares/      # Middlewares reutilizables (errores)
models/           # Modelos y esquemas Mongoose
repositories/     # Acceso a datos (DAO)
routes/           # Definición de rutas Express
services/         # Lógica de negocio y validaciones
server.mjs        # Punto de entrada de la API
```

## Variables de entorno
- `PORT`: puerto HTTP (default 3000).
- `MONGO_URI`: cadena de conexión a MongoDB (obligatoria).

## Endpoints
Base: `/api/books`

- `GET /` — Lista todos los libros.
- `GET /:id` — Obtiene un libro por ID.
- `POST /` — Crea un libro.
  - Body JSON obligatorio: `{ "title", "author", "genre", "status" }`
  - Campos opcionales: `year`, `coverUrl`
- `PUT /:id` — Actualiza un libro (mismos campos que creación).
- `DELETE /:id` — Elimina un libro.

Ejemplo de creación:
```http
POST /api/books
Content-Type: application/json

{
  "title": "Clean Architecture",
  "author": "Robert C. Martin",
  "genre": "Software",
  "status": "pendiente",
  "year": "2017",
  "coverUrl": "https://example.com/cover.jpg"
}
```

Estados válidos para `status`: `pendiente`, `leyendo`, `leido`.

## Manejo de errores
- Respuestas con JSON `{ "message": "..." }`.
- 400 por campos faltantes.
- 404 cuando no se encuentra el recurso.
- 500 para errores no controlados.

## Notas y buenas prácticas
- Validar que `MONGO_URI` esté definido antes de ejecutar.
- Mantener un único proceso escuchando el puerto definido.
- Para despliegue, manejar logs y variables de entorno con un gestor seguro (ej. dotenv en desarrollo, variables del host en producción).
