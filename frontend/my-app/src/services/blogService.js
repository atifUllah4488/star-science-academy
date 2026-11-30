// Blog Service - Handles all blog operations with Firebase
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../config/firebase';

const blogService = {
  // Get all blog posts
  getAllPosts: async () => {
    try {
      const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
    }
  },

  // Get single blog post by ID
  getPostById: async (id) => {
    try {
      const docRef = doc(db, 'posts', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data()
        };
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error fetching post:', error);
      throw error;
    }
  },

  // Get a post by its title, while retaining support for old slug and ID links.
  getPostBySlug: async (titleOrId) => {
    try {
      const title = decodeURIComponent(titleOrId || '').trim();
      const titleQuery = query(collection(db, 'posts'), where('title', '==', title));
      const titleSnapshot = await getDocs(titleQuery);
      if (!titleSnapshot.empty) {
        const postDocument = titleSnapshot.docs[0];
        return { id: postDocument.id, ...postDocument.data() };
      }

      const slugQuery = query(collection(db, 'posts'), where('urlSlug', '==', title));
      const slugSnapshot = await getDocs(slugQuery);
      if (!slugSnapshot.empty) {
        const postDocument = slugSnapshot.docs[0];
        return { id: postDocument.id, ...postDocument.data() };
      }

      const posts = await blogService.getAllPosts();
      return posts.find(post => post.title?.trim() === title) || blogService.getPostById(titleOrId);
    } catch (error) {
      console.error('Error fetching post by slug:', error);
      throw error;
    }
  },

  // Create new blog post
  createPost: async (postData) => {
    try {
      const docRef = await addDoc(collection(db, 'posts'), {
        ...postData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return docRef;
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  },

  // Update existing blog post
  updatePost: async (id, postData) => {
    try {
      const docRef = doc(db, 'posts', id);
      await updateDoc(docRef, {
        ...postData,
        updatedAt: serverTimestamp()
      });
      return docRef;
    } catch (error) {
      console.error('Error updating post:', error);
      throw error;
    }
  },

  // Delete blog post
  deletePost: async (id) => {
    try {
      const docRef = doc(db, 'posts', id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting post:', error);
      throw error;
    }
  },

  uploadImage: async (file) => {
    try {
      if (!file) {
        throw new Error('No image file selected.');
      }

      // Firestore documents are limited to 1 MiB, so leave room for post data.
      if (file.size > 700 * 1024) {
        throw new Error('Image size must be less than 700KB.');
      }

      return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Could not read image file.'));
        reader.readAsDataURL(file);
      });
    } catch (error) {
      console.error('Error preparing image:', error);
      throw error;
    }
  },

  // Get posts by category
  getPostsByCategory: async (category) => {
    try {
      const q = query(
        collection(db, 'posts'), 
        where('category', '==', category),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error getting posts by category:', error);
      throw error;
    }
  },

  // Search posts
  searchPosts: async (searchTerm) => {
    try {
      const term = searchTerm?.trim().toLowerCase();
      if (!term) {
        return [];
      }

      const allPosts = await blogService.getAllPosts();
      return allPosts.filter(post => 
        post.title?.toLowerCase().includes(term) ||
        post.content?.toLowerCase().includes(term) ||
        post.excerpt?.toLowerCase().includes(term)
      );
    } catch (error) {
      console.error('Error searching posts:', error);
      throw error;
    }
  },

  // Get published posts only
  getPublishedPosts: async () => {
    try {
      const q = query(
        collection(db, 'posts'), 
        where('status', '==', 'published'),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error getting published posts:', error);
      throw error;
    }
  }
};

export default blogService;