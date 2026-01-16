<div align="center">

# 📚 Servidor Biblioteca

API REST para gestionar un catalogo de libros con Express y MongoDB.

![Node](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%20%7C%20Local-47A248?logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-7.x-880000?logo=mongoose&logoColor=white)

**Links:** [API Base](#api-integration--endpoints) · [Documentacion](#descripcion) · [Despliegue](#deployment)

**Indice rapido:** [Inicio](#inicio-rapido) · [Arquitectura](#arquitectura) · [Endpoints](#api-integration--endpoints) · [Variables](#variables-de-entorno)

</div>

---

## 📑 Tabla de Contenidos
- [📌 Descripcion](#descripcion)
- [✅ Caracteristicas](#caracteristicas)
- [🧰 Stack Tecnologico](#stack-tecnologico)
- [🚀 Inicio Rapido](#inicio-rapido)
- [🏗️ Arquitectura](#arquitectura)
- [🗂️ Estructura del Proyecto](#estructura-del-proyecto)
- [🧩 Componentes / Modulos Principales](#componentes--modulos-principales)
- [🧪 Validaciones](#validaciones)
- [🌐 API Integration / Endpoints](#api-integration--endpoints)
- [📜 Scripts Disponibles](#scripts-disponibles)
- [🔐 Variables de Entorno](#variables-de-entorno)
- [🚢 Deployment](#deployment)
- [📚 Guias de Uso](#guias-de-uso)
- [🧰 Personalizacion / Extension](#personalizacion--extension)
- [🤝 Contribuciones](#contribuciones)
- [📄 Licencia](#licencia)

---

## 📌 Descripcion
Esta API resuelve la gestion basica de un catalogo de libros (crear, listar, actualizar y eliminar) sobre MongoDB.

- **Problema:** centralizar el inventario de libros con operaciones CRUD simples y consistentes.
- **Para quien:** equipos que necesitan un backend liviano para una biblioteca o catalogo editorial.
- **Tipo:** API REST backend en Node.js con arquitectura por capas.

---

## ✅ Caracteristicas
- [x] CRUD completo de libros.
- [x] IDs UUID como `_id` en MongoDB.
- [x] Validacion de payload en la capa de servicio.
- [x] Manejo centralizado de errores.
- [x] CORS y logging HTTP con morgan.
- [x] Esquema Mongoose con `timestamps` y `toJSON` limpio.

---

## 🧰 Stack Tecnologico
| Tecnologia | Proposito |
| --- | --- |
| Node.js 18+ | Runtime del servidor |
| Express 4 | Enrutamiento y middleware HTTP |
| MongoDB | Persistencia de datos |
| Mongoose 7 | ODM y validaciones de esquema |
| UUID | Generacion de IDs consistentes |
| dotenv | Configuracion por variables de entorno |
| morgan | Logging de requests |
| cors | Control de acceso CORS |

---

## 🚀 Inicio Rapido

**Prerrequisitos**
- Node.js 18+ y npm.
- MongoDB accesible (Atlas o local) con una URI valida.

**Instalacion**
```bash
npm install
```

**Variables de entorno**
Crea `.env` en la raiz:
```env
PORT=3000
MONGO_URI=mongodb+srv://usuario:password@host/Books
```

**Ejecucion**
```bash
npm run dev
```

El servidor inicia en `http://localhost:3000` (o el `PORT` definido).

---

## 🏗️ Arquitectura

**Patrones y capas**
- Controladores delgados que delegan logica.
- Servicios con validacion y reglas de negocio.
- Repositorios con acceso a datos via Mongoose.

**Flujo de datos**
```
Client
  |
  v
Routes -> Controllers -> Services -> Repositories -> MongoDB
  ^                               |
  |                               v
  +----------------------- Error Handler
```

---

## 🗂️ Estructura del Proyecto
```
config/           # Configuracion de base de datos
controllers/      # Controladores HTTP
middlewares/      # Manejo de errores y middlewares
models/           # Modelos Mongoose
repositories/     # Acceso a datos (DAO)
routes/           # Definicion de rutas Express
services/         # Logica de negocio y validaciones
server.mjs        # Punto de entrada
```

---

## 🧩 Componentes / Modulos Principales
- **Controllers:** orquestan requests y responses. Ej: `controllers/bookController.mjs`.
- **Services:** validan y aplican reglas. Ej: `services/bookService.mjs`.
- **Repositories:** encapsulan operaciones Mongoose. Ej: `repositories/bookRepository.mjs`.
- **Models:** definen el esquema y transformaciones. Ej: `models/bookModel.mjs`.
- **Middlewares:** manejan errores globales. Ej: `middlewares/errorHandler.mjs`.
- **Config:** conexion a MongoDB. Ej: `config/dbConfig.mjs`.

---

## 🧪 Validaciones
- **Servicio:** exige `title`, `author`, `genre`, `status` y devuelve 400 si faltan.
- **Mongoose:** enum para `status` (`pendiente`, `leyendo`, `leido`) y required en campos clave.

---

## 🌐 API Integration / Endpoints
**Base URL:** `/books`

| Metodo | Ruta | Descripcion | Codigo exito |
| --- | --- | --- | --- |
| GET | `/books` | Lista todos los libros | 200 |
| GET | `/books/:id` | Obtiene un libro por ID | 200 |
| POST | `/books` | Crea un libro | 201 |
| PUT | `/books/:id` | Actualiza un libro | 200 |
| DELETE | `/books/:id` | Elimina un libro | 204 |

**Modelo de datos (TypeScript referencia)**
```ts
type BookStatus = "pendiente" | "leyendo" | "leido";

interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  status: BookStatus;
  year?: string;
  coverUrl?: string;
  createdAt: string;
  updatedAt: string;
}
```

**Ejemplo de creacion**
```http
POST /books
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

<details>
<summary>Respuesta 200/201 (ejemplo)</summary>

```json
{
  "id": "0f3a1f1c-5e12-4f0a-bb0e-2a3c0d1f9b61",
  "title": "Clean Architecture",
  "author": "Robert C. Martin",
  "genre": "Software",
  "status": "pendiente",
  "year": "2017",
  "coverUrl": "https://example.com/cover.jpg",
  "createdAt": "2025-11-25T18:27:00.000Z",
  "updatedAt": "2025-11-25T18:27:00.000Z"
}
```
</details>

---

## 📜 Scripts Disponibles
| Script | Descripcion |
| --- | --- |
| `npm run dev` | Inicia el servidor en modo desarrollo |
| `npm start` | Inicia el servidor en modo produccion simple |

---

## 🔐 Variables de Entorno
| Variable | Requerida | Descripcion | Ejemplo |
| --- | --- | --- | --- |
| `PORT` | No | Puerto HTTP del servidor | `3000` |
| `MONGO_URI` | Si | URI de conexion a MongoDB | `mongodb+srv://.../Books` |

**Ejemplo `.env`**
```env
PORT=3000
MONGO_URI=mongodb+srv://usuario:password@host/Books
```

---

## 🚢 Deployment
**Servicio recomendado:** Render (o Railway). La aplicacion no requiere build.

**Pasos sugeridos**
1. Crear un servicio web de Node.js.
2. Configurar variables `PORT` y `MONGO_URI`.
3. Comando de inicio: `npm start`.
4. Verificar logs y salud del endpoint `GET /books`.

<details>
<summary>Checklist de despliegue</summary>

- Base de datos accesible desde el proveedor.
- IPs permitidas en MongoDB Atlas si aplica.
- Variables de entorno configuradas sin exponer credenciales.
</details>

---

## 📚 Guias de Uso
**Flujos comunes**
- **Alta de libro:** `POST /books` con los campos requeridos.
- **Listado:** `GET /books` para recuperar el catalogo completo.
- **Actualizacion:** `PUT /books/:id` con los campos actualizados.
- **Baja:** `DELETE /books/:id` para eliminar el recurso.

**Ejemplo rapido (curl)**
```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Dune","author":"Frank Herbert","genre":"Sci-Fi","status":"leyendo"}'
```

---

## 🧰 Personalizacion / Extension
- Agregar paginacion y filtros por `author`, `genre` o `status`.
- Incluir autenticacion (JWT) y control de roles.
- Exponer documentacion OpenAPI/Swagger.

---

## 🤝 Contribuciones
Las contribuciones son bienvenidas. Abrir un issue con la propuesta o enviar un PR con descripcion clara y pruebas asociadas.

---

## 📄 Licencia
Por definir. Incluir `LICENSE` con el tipo elegido (por ejemplo, MIT).

---

<div align="center">

Hecho con Node.js y MongoDB. · [Volver arriba](#tabla-de-contenidos)

</div>
