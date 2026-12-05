import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from './store/postsSlice';
import PostFilter from './components/PostFilter';
import PostList from './components/PostList';
import PostForm from './components/PostForm';

export default function App() {
  const dispatch = useDispatch();
  const errorMessage = useSelector((state) => state.posts.errorMessage);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <main style={{ maxWidth: '800px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Gestión de Posts</h1>

      {errorMessage && (
        <p style={{ color: '#b00020', marginBottom: '12px' }}>{errorMessage}</p>
      )}

      <PostFilter />
      <PostList />
      <PostForm />
    </main>
  );
}