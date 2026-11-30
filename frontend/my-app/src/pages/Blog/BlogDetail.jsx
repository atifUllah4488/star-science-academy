import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBlog } from '../../context/useBlog';
import Navbar from '../../components/navbar/navbar';
import Footer from '../../components/footer/footer';

// Function to generate structured data based on schema type
const generateStructuredData = (post, schemaType) => {
  const baseData = {
    '@context': 'https://schema.org',
    '@type': schemaType || 'BlogPosting',
    headline: post.title,
    description: post.excerpt || post.metaDescription || post.content?.substring(0, 160),
    author: {
      '@type': 'Person',
      name: post.author
    },
    datePublished: post.publishedDate,
    dateModified: post.updatedAt || post.publishedDate,
    image: post.imageUrl || post.ogImage
  };

  if (schemaType === 'BlogPosting') {
    return {
      ...baseData,
      blogPost: true
    };
  }

  if (schemaType === 'Article') {
    return {
      ...baseData,
      articleSection: post.category
    };
  }

  if (schemaType === 'NewsArticle') {
    return {
      ...baseData,
      dateline: post.publishedDate
    };
  }

  return baseData;
};

const BlogDetail = () => {
  const { title } = useParams();
  const navigate = useNavigate();
  const { loading, error, fetchPost } = useBlog();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const loadPost = async () => {
      const postData = await fetchPost(title);
      if (postData) {
        // Check if post is published (for public access)
        if (postData.status !== 'published') {
          setPost(null);
          return;
        }
        setPost(postData);
        
        // Update document head for SEO
        document.title = `${postData.seoTitle || postData.title} | Star Science Academy`;
        
        // Update meta description
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
          metaDescription.setAttribute('content', postData.metaDescription || postData.excerpt);
        }
        
        // Update canonical URL
        if (postData.canonicalUrl) {
          let canonical = document.querySelector('link[rel="canonical"]');
          if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
          }
          canonical.setAttribute('href', `https://starscienceacademy.com/${postData.canonicalUrl}`);
        }
        
        // Update robots meta
        const robotsContent = [
          !postData.searchEngineIndex ? 'noindex' : 'index',
          !postData.searchEngineFollow ? 'nofollow' : 'follow'
        ].filter(Boolean).join(', ');
        
        let robotsMeta = document.querySelector('meta[name="robots"]');
        if (!robotsMeta) {
          robotsMeta = document.createElement('meta');
          robotsMeta.name = 'robots';
          document.head.appendChild(robotsMeta);
        }
        robotsMeta.setAttribute('content', robotsContent || 'index, follow');
        
        // Update Open Graph tags
        const updateOGTag = (property, content) => {
          let ogTag = document.querySelector(`meta[property="${property}"]`);
          if (!ogTag) {
            ogTag = document.createElement('meta');
            ogTag.setAttribute('property', property);
            document.head.appendChild(ogTag);
          }
          ogTag.setAttribute('content', content);
        };
        
        updateOGTag('og:title', postData.ogTitle || postData.title);
        updateOGTag('og:description', postData.ogDescription || postData.excerpt);
        updateOGTag('og:image', postData.ogImage || postData.imageUrl);
        updateOGTag('og:type', 'article');
        updateOGTag('og:url', window.location.href);
        
        // Add structured data
        const structuredData = generateStructuredData(postData, postData.schemaType);
        let scriptTag = document.getElementById('structured-data');
        if (!scriptTag) {
          scriptTag = document.createElement('script');
          scriptTag.id = 'structured-data';
          scriptTag.type = 'application/ld+json';
          document.head.appendChild(scriptTag);
        }
        scriptTag.textContent = JSON.stringify(structuredData);
      }
    };
    loadPost();
  }, [title, fetchPost]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-10">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-green-600 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Loading blog post...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gray-50 pt-10">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
            {error || 'Blog post not found'}
          </div>
          <button
            onClick={() => navigate('/blog')}
            className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Back to Blog
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-10 ">
      <Navbar />
      
      {/* Blog Header */}
      <div className="bg-gradient-to-r from-zinc-950 via-indigo-900 to-gray-950 text-white py-12">
        <div className="container mx-auto px-4 ">
          <button
            onClick={() => navigate('/blog')}
            className="mb-4 text-green-100 hover:text-white transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </button>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-green-100">
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {post.author}
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {post.publishedDate}
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {post.readTime || '5 min read'}
            </span>
          </div>
        </div>
      </div>

      {/* Blog Content */}
      <div className="container mx-auto px-4 py-6 ">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-2xl  overflow-hidden">
          {/* Featured Image */}
          {post.imageUrl && (
            <div className="w-full h-64 md:h-96 overflow-hidden">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="p-6 border-b">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Blog Content */}
          <div className="p-6 md:p-8">
            <div className="prose prose-lg max-w-none">
              <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                {post.content}
              </div>
            </div>

            {/* Excerpt/Description */}
            {post.excerpt && (
              <div className="mt-8 p-4 bg-gray-50 rounded-lg border-l-4 border-green-600">
                <h3 className="font-semibold text-gray-800 mb-2">Summary</h3>
                <p className="text-gray-600">{post.excerpt}</p>
              </div>
            )}
          </div>

          {/* Post Meta */}
          <div className="p-6 bg-gray-50 border-t">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="text-gray-600">
                <span className="font-medium">Category:</span> {post.category || 'General'}
              </div>
              <div className="text-gray-600">
                <span className="font-medium">Status:</span>{' '}
                <span className={`px-2 py-1 rounded-full text-xs ${
                  post.status === 'published' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {post.status || 'published'}
                </span>
              </div>
              {post.urlSlug && (
                <div className="text-gray-600">
                  <span className="font-medium">URL Slug:</span> {post.urlSlug}
                </div>
              )}
              {post.schemaType && (
                <div className="text-gray-600">
                  <span className="font-medium">Schema Type:</span> {post.schemaType}
                </div>
              )}
              {post.pharmacyCompliance && (
                <div className="text-gray-600">
                  <span className="font-medium">Compliance:</span> Informational content only
                </div>
              )}
            </div>
            
            {/* SEO Info */}
            {(post.seoTitle || post.metaDescription) && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-2">SEO Information</h4>
                {post.seoTitle && (
                  <div className="text-sm text-gray-600 mb-1">
                    <span className="font-medium">SEO Title:</span> {post.seoTitle}
                  </div>
                )}
                {post.metaDescription && (
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Meta Description:</span> {post.metaDescription}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BlogDetail;