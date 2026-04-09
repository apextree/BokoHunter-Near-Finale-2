import React, { createContext, useContext, useState, useCallback } from 'react';

const PostContext = createContext();

export function PostProvider({ children }) {
  const [posts, setPosts] = useState([]);

  const addPost = useCallback((post) => {
    setPosts(prev => [{ ...post, id: Date.now().toString() }, ...prev]);
  }, []);

  return (
    <PostContext.Provider value={{ posts, addPost }}>
      {children}
    </PostContext.Provider>
  );
}

export function usePosts() {
  const ctx = useContext(PostContext);
  if (!ctx) {
    throw new Error('usePosts must be used within a PostProvider');
  }
  return ctx;
}

