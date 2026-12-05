import { useDispatch, useSelector } from 'react-redux';
import { deletePost } from '../store/postsSlice';

export default function PostList() {
  const dispatch = useDispatch();
  const { items, activeFilter, status } = useSelector((state) => state.posts);

  const normalizedFilter = activeFilter.toLowerCase();
  const filteredPosts = normalizedFilter
    ? items.filter((post) => post.name.toLowerCase().includes(normalizedFilter))
    : items;

  if (status === 'loading') {
    return <p>Cargando posts...</p>;
  }

  return (
    <table
      border="1"
      cellPadding="8"
      cellSpacing="0"
      style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}
    >
      <thead>
        <tr style={{ backgroundColor: '#d9d9d9', textAlign: 'left' }}>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        {filteredPosts.length === 0 ? (
          <tr>
            <td colSpan="3">No hay posts para mostrar.</td>
          </tr>
        ) : (
          filteredPosts.map((post) => (
            <tr key={post.id}>
              <td>{post.name}</td>
              <td>{post.description}</td>
              <td>
                <button
                  type="button"
                  onClick={() => dispatch(deletePost(post.id))}
                  style={{ cursor: 'pointer' }}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}