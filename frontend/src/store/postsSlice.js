import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async (_, { rejectWithValue }) => {
  try {
    const response = await fetch(`${API_URL}/posts`);
    if (!response.ok) {
      return rejectWithValue('No se pudieron cargar los posts');
    }
    return await response.json();
  } catch (error) {
    return rejectWithValue(error.message || 'Error de conexión con el backend');
  }
});

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (postPayload, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postPayload),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return rejectWithValue(errorData.error || 'No se pudo crear el post');
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message || 'Error al crear el post');
    }
  }
);

export const deletePost = createAsyncThunk('posts/deletePost', async (postId, { rejectWithValue }) => {
  try {
    const response = await fetch(`${API_URL}/posts/${postId}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return rejectWithValue(errorData.error || 'No se pudo eliminar el post');
    }
    return await response.json();
  } catch (error) {
    return rejectWithValue(error.message || 'Error al eliminar el post');
  }
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],
    searchInput: '',
    activeFilter: '',
    status: 'idle',
    errorMessage: null,
  },
  reducers: {
    setSearchInput: (state, action) => {
      state.searchInput = action.payload;
    },
    applyNameFilter: (state) => {
      state.activeFilter = state.searchInput.trim();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
        state.errorMessage = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.errorMessage = action.payload;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.errorMessage = null;
      })
      .addCase(createPost.rejected, (state, action) => {
        state.errorMessage = action.payload;
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        const deletedId = action.payload.id;
        state.items = state.items.filter((post) => post.id !== deletedId);
        state.errorMessage = null;
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.errorMessage = action.payload;
      });
  },
});

export const { setSearchInput, applyNameFilter } = postsSlice.actions;
export default postsSlice.reducer;