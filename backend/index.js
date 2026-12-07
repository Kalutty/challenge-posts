const express = require('express');
const cors = require('cors');
const { pool, initDb } = require('./db');

const app = express();
const port = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json());

// 1. Obtener lista completa de posts
app.get('/posts', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, description, created_at AS "createdAt" FROM posts ORDER BY id ASC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener posts:', error);
    res.status(500).json({ error: 'Error interno al obtener los posts' });
  }
});

// 2. Crear post y retornar el post creado
app.post('/posts', async (req, res) => {
  const { name, description } = req.body;

  if (!name || !name.trim() || !description || !description.trim()) {
    return res.status(400).json({ error: 'Los campos name y description son obligatorios' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO posts (name, description)
       VALUES ($1, $2)
       RETURNING id, name, description, created_at AS "createdAt"`,
      [name.trim(), description.trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error al crear post:', error);
    res.status(500).json({ error: 'Error interno al crear el post' });
  }
});

// 3. Eliminar post y retornar el post eliminado
app.delete('/posts/:id', async (req, res) => {
  const postId = Number(req.params.id);

  if (!Number.isInteger(postId) || postId <= 0) {
    return res.status(400).json({ error: 'El id del post no es válido' });
  }

  try {
    const result = await pool.query(
      `DELETE FROM posts
       WHERE id = $1
       RETURNING id, name, description, created_at AS "createdAt"`,
      [postId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Post no encontrado' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error al eliminar post:', error);
    res.status(500).json({ error: 'Error interno al eliminar el post' });
  }
});

// Inicializa la tabla en la BD y luego levanta el servidor HTTP
initDb()
  .then(() => {
    app.listen(port, '0.0.0.0', () => {
      console.log(`Backend escuchando en http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error('No se pudo inicializar la base de datos:', error);
    process.exit(1);
  });