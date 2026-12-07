# Gestión de Posts — React, Redux, Node.js, PostgreSQL y Docker

Aplicación web *full-stack* contenerizada para la gestión de publicaciones (**Posts**), que permite listar, crear, eliminar y filtrar registros por nombre de forma local.

## Arquitectura y Stack Tecnológico

El proyecto está organizado en tres contenedores independientes orquestados mediante **Docker Compose**:

* **Frontend (`http://localhost:5173`):** React 19, Vite y Redux Toolkit (`@reduxjs/toolkit`, `react-redux`).
* **Backend (`http://localhost:4000`):** Node.js 20, Express, `pg` y `cors`.
* **Base de Datos (`localhost:5432`):** PostgreSQL 16 (Alpine) con volumen persistente `posts_data`.

## Requisitos Previos

Para ejecutar este proyecto localmente **no necesitas instalar Node.js ni PostgreSQL** en tu equipo; únicamente requieres:

* [Git](https://git-scm.com/)
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) (o Docker Engine + Docker Compose en Linux)

## Instalación y Puesta en Marcha Local

### 1. Clonar el repositorio

```bash
git clone https://github.com/Kalutty/challenge-posts.git
cd challenge-posts
```

### 2. Construir y levantar los contenedores

Desde la raíz del proyecto (donde se encuentra `docker-compose.yml`), ejecuta:

```bash
docker compose up -d --build
```

Docker descargará las imágenes base, instalará las dependencias dentro de cada contenedor, inicializará la base de datos PostgreSQL y creará automáticamente la tabla `posts`.

### 3. Verificar que los servicios estén activos

```bash
docker compose ps
```

Deberías ver los tres contenedores (`posts_postgres`, `posts_backend` y `posts_frontend`) en estado `Up` / `healthy`.

### 4. Acceder a la aplicación

* **Interfaz Web (Frontend):** <http://localhost:5173>
* **API REST (Backend):** <http://localhost:4000/posts>

## Endpoints de la API

| Método | Ruta | Descripción | Cuerpo / Parámetros |
| :--- | :--- | :--- | :--- |
| `GET` | `/posts` | Obtiene la lista completa de posts ordenados por `id`. | — |
| `POST` | `/posts` | Crea un nuevo post y retorna el registro creado. | `{ "name": "Título", "description": "Detalle" }` |
| `DELETE` | `/posts/:id` | Elimina el post por su `id` y retorna el registro eliminado. | Parámetro de ruta `id` numérico |

## Funcionalidades Principales

* **Carga única inicial:** Al abrir o recargar la vista principal, el frontend consulta `GET /posts` una sola vez y almacena el listado en el *store* de Redux.
* **Filtrado local por nombre:** La búsqueda por nombre se ejecuta directamente en memoria sobre el estado de Redux sin generar peticiones adicionales al servidor.
* **Creación y eliminación reactiva:** Al crear o eliminar un post, el backend persiste el cambio en PostgreSQL y devuelve el objeto afectado para actualizar la tabla al instante.
* **Persistencia de datos:** Los registros se guardan en el volumen nombrado `posts_data`, conservándose incluso si reinicias los contenedores.

## Comandos Útiles de Docker

* **Ver logs en tiempo real de todos los servicios:**
  ```bash
  docker compose logs -f
  ```

* **Detener los contenedores (conservando los datos en PostgreSQL):**
  ```bash
  docker compose down
  ```

* **Detener los contenedores y borrar también la base de datos local (reinicio limpio):**
  ```bash
  docker compose down -v
  ```

## Estructura del Proyecto

```text
challenge-posts/
├── backend/
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── package.json
│   ├── db.js
│   └── index.js
├── frontend/
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── store/
│       │   ├── store.js
│       │   └── postsSlice.js
│       └── components/
│           ├── PostFilter.jsx
│           ├── PostList.jsx
│           └── PostForm.jsx
├── .gitignore
├── docker-compose.yml
└── README.md
```