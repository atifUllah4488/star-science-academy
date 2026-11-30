import { useState, useEffect, useCallback } from 'react';
import blogService from '../services/blogService';
import BlogContext from './BlogContextInstance';

export const BlogProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPost, setCurrentPost] = useState(null);

  // Fetch all posts
  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await blogService.getAllPosts();
      // Convert Firestore timestamps to dates for display
      const processedData = data.map(post => ({
        ...post,
        createdAt: post.createdAt?.toDate() || new Date(),
        updatedAt: post.updatedAt?.toDate() || new Date()
      }));
      setPosts(processedData);
    } catch (err) {
      setError('Failed to fetch posts');
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch single post
  const fetchPost = useCallback(async (slug) => {
    setLoading(true);
    setError(null);
    try {
      const data = await blogService.getPostBySlug(slug);
      if (data) {
        const processedData = {
          ...data,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date()
        };
        setCurrentPost(processedData);
        return processedData;
      }
      return null;
    } catch (err) {
      setError('Failed to fetch post');
      console.error('Error fetching post:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create new post
  const createPost = async (postData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await blogService.createPost(postData);
      await fetchPosts(); // Refresh posts list
      return result;
    } catch (err) {
      setError('Failed to create post');
      console.error('Error creating post:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update post
  const updatePost = async (id, postData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await blogService.updatePost(id, postData);
      await fetchPosts(); // Refresh posts list
      return result;
    } catch (err) {
      setError('Failed to update post');
      console.error('Error updating post:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete post
  const deletePost = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await blogService.deletePost(id);
      await fetchPosts(); // Refresh posts list
    } catch (err) {
      setError('Failed to delete post');
      console.error('Error deleting post:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Upload image
  const uploadImage = async (file) => {
    setLoading(true);
    setError(null);
    try {
      const imageUrl = await blogService.uploadImage(file);
      return imageUrl;
    } catch (err) {
      setError('Failed to upload image');
      console.error('Error uploading image:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };
  // Search posts
  const searchPosts = async (searchTerm) => {
    setLoading(true);
    setError(null);
    try {
      const results = await blogService.searchPosts(searchTerm);
      return results;
    } catch (err) {
      setError('Failed to search posts');
      console.error('Error searching posts:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Get posts by category
  const getPostsByCategory = async (category) => {
    setLoading(true);
    setError(null);
    try {
      const results = await blogService.getPostsByCategory(category);
      return results;
    } catch (err) {
      setError('Failed to get posts by category');
      console.error('Error getting posts by category:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Load posts on mount
  useEffect(() => {
    let isMounted = true;

    const loadPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await blogService.getAllPosts();
        if (isMounted) {
          const processedData = data.map(post => ({
            ...post,
            createdAt: post.createdAt?.toDate() || new Date(),
            updatedAt: post.updatedAt?.toDate() || new Date()
          }));
          setPosts(processedData);
        }
      } catch (err) {
        if (isMounted) {
          setError('Failed to fetch posts');
          console.error('Error fetching posts:', err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadPosts();
    return () => {
      isMounted = false;
    };
  }, []);

  const value = {
    posts,
    loading,
    error,
    currentPost,
    fetchPosts,
    fetchPost,
    createPost,
    updatePost,
    deletePost,
    uploadImage,
    searchPosts,
    getPostsByCategory,
    setCurrentPost
  };

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
};

export default BlogContext;