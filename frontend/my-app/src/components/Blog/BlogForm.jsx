import { useState } from 'react';
import { useBlog } from '../../context/useBlog';

const BlogForm = ({ editingPost = null }) => {
  const { createPost, updatePost, uploadImage, loading } = useBlog();
  const [formData, setFormData] = useState({
    title: editingPost?.title || '',
    urlSlug: editingPost?.urlSlug || '',
    content: editingPost?.content || '',
    excerpt: editingPost?.excerpt || '',
    author: editingPost?.author || '',
    category: editingPost?.category || 'Education',
    tags: editingPost?.tags || [],
    status: editingPost?.status || 'draft',
    imageUrl: editingPost?.imageUrl || '',
    imageUploadType: editingPost?.imageUploadType || 'upload',
    imageAltText: editingPost?.imageAltText || '',
    seoTitle: editingPost?.seoTitle || '',
    metaDescription: editingPost?.metaDescription || '',
    canonicalUrl: editingPost?.canonicalUrl || '',
    searchEngineIndex: editingPost?.searchEngineIndex !== false,
    searchEngineFollow: editingPost?.searchEngineFollow !== false,
    schemaType: editingPost?.schemaType || 'BlogPosting',
    pharmacyCompliance: editingPost?.pharmacyCompliance || false,
    ogTitle: editingPost?.ogTitle || '',
    ogDescription: editingPost?.ogDescription || '',
    ogImage: editingPost?.ogImage || ''
  });
  const [tagInput, setTagInput] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const categories = [
    'Education',
    'Science',
    'Technology',
    'Health',
    'Research',
    'Faculty News',
    'Student Success',
    'General'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput.trim()]
      });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          imageUrl: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUpload = async () => {
    if (imageFile) {
      try {
        // Check file size (max 5MB)
        if (imageFile.size > 5 * 1024 * 1024) {
          setError('Image size must be less than 5MB');
          return null;
        }
        const imageUrl = await uploadImage(imageFile);
        return imageUrl;
      } catch (err) {
        setError('Failed to upload image. Please try again.');
        console.error('Image upload error:', err);
        return null;
      }
    }
    return formData.imageUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Title and content are required');
      return;
    }

    try {
      let finalImageUrl = formData.imageUrl;
      
      // Upload image if there's a new file
      if (imageFile) {
        finalImageUrl = await handleImageUpload();
      }

      const postData = {
        ...formData,
        imageUrl: finalImageUrl,
        publishedDate: editingPost?.publishedDate || new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'long',
          year: 'numeric'
        }),
        readTime: `${Math.ceil(formData.content.split(' ').length / 200)} min read`
      };

      if (editingPost) {
        await updatePost(editingPost.id, postData);
        setSuccess('Blog post updated successfully!');
      } else {
        await createPost(postData);
        setSuccess('Blog post created successfully!');
        // Reset form
        setFormData({
          title: '',
          urlSlug: '',
          content: '',
          excerpt: '',
          author: '',
          category: 'Education',
          tags: [],
          status: 'draft',
          imageUrl: '',
          imageUploadType: 'upload',
          imageAltText: '',
          seoTitle: '',
          metaDescription: '',
          canonicalUrl: '',
          searchEngineIndex: true,
          searchEngineFollow: true,
          schemaType: 'BlogPosting',
          pharmacyCompliance: false,
          ogTitle: '',
          ogDescription: '',
          ogImage: ''
        });
        setImageFile(null);
      }

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to save blog post. Firebase connection needed.');
      setTimeout(() => setError(''), 5000);
      console.error('Error saving post:', err);
      return;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
        {editingPost ? 'Edit Blog Post' : 'Create New Blog Post'}
      </h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-3 md:px-4 py-2 md:py-3 rounded-lg mb-4 md:mb-6 text-sm md:text-base">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-3 md:px-4 py-2 md:py-3 rounded-lg mb-4 md:mb-6 text-sm md:text-base">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
        {/* Basic Information Section */}
        <div className="border-b pb-4 md:pb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Information</h3>
          
          {/* Title */}
          <div className="mb-4">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Blog Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              placeholder="Enter blog post title"
            />
          </div>

          {/* URL Slug */}
          <div className="mb-4">
            <label htmlFor="urlSlug" className="block text-sm font-medium text-gray-700 mb-2">
              URL Slug *
            </label>
            <input
              type="text"
              id="urlSlug"
              name="urlSlug"
              value={formData.urlSlug}
              onChange={handleChange}
              required
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              placeholder="blog-post-url-slug"
            />
          </div>

          {/* Content */}
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
              Content * (Markdown supported)
            </label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows={8}
              required
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              placeholder="Write your blog post content here..."
            />
          </div>
        </div>

        {/* Publish Settings Section */}
        <div className="border-b pb-4 md:pb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Publish Settings</h3>
          
          {/* Author */}
          <div className="mb-4">
            <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-2">
              Author *
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              required
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              placeholder="Author name"
            />
          </div>

          {/* Status */}
          <div className="mb-4">
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>

          {/* Schema Type */}
          <div>
            <label htmlFor="schemaType" className="block text-sm font-medium text-gray-700 mb-2">
              Structured Data Schema *
            </label>
            <select
              id="schemaType"
              name="schemaType"
              value={formData.schemaType}
              onChange={handleChange}
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
            >
              <option value="BlogPosting">BlogPosting</option>
              <option value="Article">Article</option>
              <option value="NewsArticle">NewsArticle</option>
              <option value="FAQ">FAQ</option>
              <option value="HowTo">HowTo</option>
            </select>
          </div>
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Excerpt */}
        <div>
          <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-2">
            Excerpt (Short Description)
          </label>
          <textarea
            id="excerpt"
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
            placeholder="Brief description of the blog post"
          />
        </div>

        {/* Content */}
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
            Content *
          </label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows={8}
            required
            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
            placeholder="Write your blog post content here..."
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tags
          </label>
          <div className="flex flex-col sm:flex-row gap-2 mb-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
              className="flex-1 px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              placeholder="Add a tag and press Enter"
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="w-full sm:w-auto px-4 md:px-6 py-2 md:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm md:text-base"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.tags.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1 px-2 md:px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs md:text-sm"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="text-green-600 hover:text-green-800"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Featured Image Section */}
        <div className="border-b pb-4 md:pb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Featured Image</h3>
          
          {/* Image Upload Type */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image Upload Type
            </label>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="imageUploadType"
                  value="upload"
                  checked={formData.imageUploadType === 'upload'}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span>Upload File</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="imageUploadType"
                  value="url"
                  checked={formData.imageUploadType === 'url'}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span>Image URL</span>
              </label>
            </div>
          </div>

          {/* Image URL or File Upload */}
          {formData.imageUploadType === 'url' ? (
            <div className="mb-4">
              <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 mb-2">
                Image URL
              </label>
              <input
                type="url"
                id="imageUrl"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
                placeholder="https://example.com/image.jpg"
              />
            </div>
          ) : (
            <div className="mb-4">
              <label htmlFor="imageFile" className="block text-sm font-medium text-gray-700 mb-2">
                Upload File
              </label>
              <input
                type="file"
                id="imageFile"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              />
            </div>
          )}

          {/* Alt Text */}
          <div className="mb-4">
            <label htmlFor="imageAltText" className="block text-sm font-medium text-gray-700 mb-2">
              Alt Text
            </label>
            <input
              type="text"
              id="imageAltText"
              name="imageAltText"
              value={formData.imageAltText}
              onChange={handleChange}
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              placeholder="Describe the image for SEO and accessibility"
            />
          </div>

          {/* Image Preview */}
          {formData.imageUrl && (
            <div className="mt-4">
              <img
                src={formData.imageUrl}
                alt={formData.imageAltText || 'Preview'}
                className="w-full h-32 md:h-48 object-cover rounded-lg"
              />
            </div>
          )}
        </div>

        {/* SEO Settings Section */}
        <div className="border-b pb-4 md:pb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">SEO Settings</h3>
          
          {/* SEO Title */}
          <div className="mb-4">
            <label htmlFor="seoTitle" className="block text-sm font-medium text-gray-700 mb-2">
              SEO Title (max 60 chars)
            </label>
            <input
              type="text"
              id="seoTitle"
              name="seoTitle"
              value={formData.seoTitle}
              onChange={handleChange}
              maxLength={60}
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              placeholder="SEO optimized title"
            />
            <p className="text-xs text-gray-500 mt-1">{formData.seoTitle.length}/60 characters</p>
          </div>

          {/* Meta Description */}
          <div className="mb-4">
            <label htmlFor="metaDescription" className="block text-sm font-medium text-gray-700 mb-2">
              Meta Description (max 160 chars)
            </label>
            <textarea
              id="metaDescription"
              name="metaDescription"
              value={formData.metaDescription}
              onChange={handleChange}
              rows={3}
              maxLength={160}
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              placeholder="Meta description for search engines"
            />
            <p className="text-xs text-gray-500 mt-1">{formData.metaDescription.length}/160 characters</p>
          </div>

          {/* Canonical URL */}
          <div className="mb-4">
            <label htmlFor="canonicalUrl" className="block text-sm font-medium text-gray-700 mb-2">
              Canonical URL (simple path)
            </label>
            <input
              type="text"
              id="canonicalUrl"
              name="canonicalUrl"
              value={formData.canonicalUrl}
              onChange={handleChange}
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              placeholder="blog-post-url"
            />
            <p className="text-xs text-gray-500 mt-1">Enter just the path, not the full URL (e.g., 'blog-post-url')</p>
          </div>

          {/* Search Engine Visibility */}
          <div className="mb-4 space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="searchEngineIndex"
                checked={formData.searchEngineIndex}
                onChange={handleChange}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">Allow search engines to index this page</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="searchEngineFollow"
                checked={formData.searchEngineFollow}
                onChange={handleChange}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">Allow search engines to follow links</span>
            </label>
          </div>
        </div>

        
        {/* Social Media Preview Section */}
        <div className="border-b pb-4 md:pb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Social Media Preview</h3>
          
          {/* OG Title */}
          <div className="mb-4">
            <label htmlFor="ogTitle" className="block text-sm font-medium text-gray-700 mb-2">
              OG Title
            </label>
            <input
              type="text"
              id="ogTitle"
              name="ogTitle"
              value={formData.ogTitle}
              onChange={handleChange}
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              placeholder="Social media title"
            />
          </div>

          {/* OG Description */}
          <div className="mb-4">
            <label htmlFor="ogDescription" className="block text-sm font-medium text-gray-700 mb-2">
              OG Description
            </label>
            <textarea
              id="ogDescription"
              name="ogDescription"
              value={formData.ogDescription}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              placeholder="Social media description"
            />
          </div>

          {/* OG Image */}
          <div className="mb-4">
            <label htmlFor="ogImage" className="block text-sm font-medium text-gray-700 mb-2">
              OG Image
            </label>
            <input
              type="url"
              id="ogImage"
              name="ogImage"
              value={formData.ogImage}
              onChange={handleChange}
              className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
              placeholder="https://example.com/og-image.jpg"
            />
          </div>

          {/* Preview */}
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-xs text-gray-500 mb-2">Preview:</p>
            <div className="bg-white p-3 rounded border">
              {formData.ogImage && (
                <img src={formData.ogImage} alt="OG Preview" className="w-full h-32 object-cover rounded mb-2" />
              )}
              <p className="font-semibold text-sm">{formData.ogTitle || 'Your Blog Title'}</p>
              <p className="text-xs text-gray-600">{formData.ogDescription || 'Your blog description...'}</p>
              <p className="text-xs text-green-600 mt-1">starscienceacademy.com</p>
            </div>
          </div>
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Excerpt */}
        <div>
          <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-2">
            Excerpt (Short Description)
          </label>
          <textarea
            id="excerpt"
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
            placeholder="Brief description of the blog post"
          />
        </div>

        {/* Submit Button */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 md:px-6 py-2 md:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed text-sm md:text-base"
          >
            {loading ? 'Saving...' : editingPost ? 'Update Post' : 'Create Post'}
          </button>
          <button
            type="button"
            onClick={() => {
              setFormData({
                title: '',
                urlSlug: '',
                content: '',
                excerpt: '',
                author: '',
                category: 'Education',
                tags: [],
                status: 'draft',
                imageUrl: '',
                imageUploadType: 'upload',
                imageAltText: '',
                seoTitle: '',
                metaDescription: '',
                canonicalUrl: '',
                searchEngineIndex: true,
                searchEngineFollow: true,
                schemaType: 'BlogPosting',
                pharmacyCompliance: false,
                ogTitle: '',
                ogDescription: '',
                ogImage: ''
              });
              setImageFile(null);
            }}
            className="w-full sm:w-auto px-4 md:px-6 py-2 md:py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm md:text-base"
          >
            Clear Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default BlogForm;