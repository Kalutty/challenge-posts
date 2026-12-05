import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createPost } from '../store/postsSlice';

export default function PostForm() {
  const dispatch = useDispatch();
  const [postName, setPostName] = useState('');
  const [postDescription, setPostDescription] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!postName.trim() || !postDescription.trim()) return;

    const resultAction = await dispatch(
      createPost({
        name: postName.trim(),
        description: postDescription.trim(),
      })
    );

    if (createPost.fulfilled.match(resultAction)) {
      setPostName('');
      setPostDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px' }}>
      <input
        type="text"
        placeholder="Nombre"
        value={postName}
        onChange={(event) => setPostName(event.target.value)}
        style={{ flex: 1, padding: '8px' }}
      />
      <input
        type="text"
        placeholder="Descripción"
        value={postDescription}
        onChange={(event) => setPostDescription(event.target.value)}
        style={{ flex: 2, padding: '8px' }}
      />
      <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Crear
      </button>
    </form>
  );
}