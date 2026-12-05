import { useDispatch, useSelector } from 'react-redux';
import { applyNameFilter, setSearchInput } from '../store/postsSlice';

export default function PostFilter() {
  const dispatch = useDispatch();
  const searchInput = useSelector((state) => state.posts.searchInput);

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(applyNameFilter());
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
      <input
        type="text"
        placeholder="Filtro de Nombre"
        value={searchInput}
        onChange={(event) => dispatch(setSearchInput(event.target.value))}
        style={{ flex: 1, padding: '8px' }}
      />
      <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Buscar
      </button>
    </form>
  );
}