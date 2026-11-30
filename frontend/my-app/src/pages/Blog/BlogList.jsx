import { useState, useMemo } from 'react';
import { useBlog } from '../../context/useBlog';
import BlogCard from '../../components/Blog/BlogCard';
import Navbar from '../../components/navbar/navbar';
import Footer from '../../components/footer/footer';

const BlogList = () => {
  const { posts, loading, error, searchPosts } = useBlog();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [searchResults, setSearchResults] = useState(null);

  // Only show published posts to public users - memoized to prevent infinite loop
  const publishedPosts = useMemo(() => {
    return posts.filter(post => post.status === 'published');
  }, [posts]);

  // Derive filtered posts based on category and search results
  const filteredPosts = useMemo(() => {
    if (searchResults !== null) {
      return searchResults;
    }
    
    if (selectedCategory === 'All Categories') {
      return publishedPosts;
    } else {
      return publishedPosts.filter(post => post.category === selectedCategory);
    }
  }, [publishedPosts, selectedCategory, searchResults]);

  const categories = [
    'All Categories',
    'Education',
    'Science',
    'Technology',
    'Health',
    'Research',
    'Faculty News',
    'Student Success'
  ];

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      const results = await searchPosts(searchTerm);
      // Filter to only show published posts
      const publishedResults = results.filter(post => post.status === 'published');
      setSearchResults(publishedResults);
    } else {
      setSearchResults(null);
    }
  };

  const handleCategoryChange = async (category) => {
    setSelectedCategory(category);
    setSearchResults(null); // Clear search results when changing category
    // The filteredPosts will automatically update based on selectedCategory
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Blog Header */}
      <div className="bg-gradient-to-r from-zinc-950 via-indigo-900 to-gray-950 py-16 h-[400px] text-center content-center">
        <div className="container mx-auto px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Star Science Academy Blog</h1>
          <p className="text-xl text-green-100">Expert insights and updates from our academic community</p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="container mx-auto px-1 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mb-6">
            <div className="flex gap-4 justify-center">
              <input
                type="text"
                placeholder="Search blog posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-[500px] px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Search
              </button>
            </div>
          </form>

          {/* Categories */}
          <div className="flex flex-wrap gap-5 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedCategory === category
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-green-600 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Loading blog posts...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-8">
            {error}
          </div>
        )}

        {/* Blog Posts Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-red-500 text-lg">No blog posts found.</p>
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default BlogList;