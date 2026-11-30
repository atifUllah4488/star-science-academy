import { useNavigate } from 'react-router-dom';
import { getPostTitle } from '../../utils/blogSlug';

const BlogCard = ({ post }) => {
  const navigate = useNavigate();
  
  if (!post) return null;
  const title = getPostTitle(post);
  const handleCardClick = () => {
    navigate(`/blog/${encodeURIComponent(title)}`);
  };
    
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Blog Image */}
      {post.imageUrl && (
        <div className="w-full h-48 overflow-hidden">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}


      {/* Blog Content */}
      <div className="p-6">
        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {post.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h3 
          className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 hover:text-green-600 transition-colors cursor-pointer"
          onClick={handleCardClick}
        >
          {post.title}
        </h3>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {post.excerpt}
          </p>
        )}

        {/* Meta Information */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <span className="font-medium">{post.author || 'Admin'}</span>
            <span>•</span>
            <span>{post.readTime || '5 min read'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>{post.publishedDate || 'Recent'}</span>
          </div>
        </div>

        {/* Read More Link */}
        <button
          onClick={handleCardClick}
          className="inline-flex items-center gap-1 mt-4 text-green-600 hover:text-green-700 font-medium transition-colors cursor-pointer bg-transparent border-none"
        >
          Read More
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default BlogCard;