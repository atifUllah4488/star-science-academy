import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../config/firebase';
import AdminSidebar from '../../components/Blog/AdminSidebar';
import BlogForm from '../../components/Blog/BlogForm';
import ManageBlog from '../../components/Blog/ManageBlog';
import ContactSubmissions from '../../components/Admin/ContactSubmissions';
import { useBlog } from '../../context/useBlog';

const AdminDashboard = () => {
  const { posts } = useBlog();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/admin/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-4 md:space-y-6">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">Dashboard Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border-l-4 border-green-600">
                <h3 className="text-base md:text-lg font-semibold text-gray-700">Total Posts</h3>
                <p className="text-2xl md:text-3xl font-bold text-green-600 mt-2">{posts?.length || 0}</p>
                <p className="text-xs md:text-sm text-gray-500 mt-1">Blog posts created</p>
              </div>
              <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border-l-4 border-blue-600">
                <h3 className="text-base md:text-lg font-semibold text-gray-700">Published</h3>
                <p className="text-2xl md:text-3xl font-bold text-blue-600 mt-2">{posts?.filter(post => post.status === 'published').length || 0}</p>
                <p className="text-xs md:text-sm text-gray-500 mt-1">Live posts</p>
              </div>
              <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border-l-4 border-yellow-600 sm:col-span-2 lg:col-span-1">
                <h3 className="text-base md:text-lg font-semibold text-gray-700">Drafts</h3>
                <p className="text-2xl md:text-3xl font-bold text-yellow-600 mt-2">{posts?.filter(post => post.status === 'draft').length || 0}</p>
                <p className="text-xs md:text-sm text-gray-500 mt-1">Unpublished posts</p>
              </div>
            </div>
            
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-md">
              <h3 className="text-base md:text-lg font-semibold text-gray-700 mb-4">Quick Actions</h3>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setActiveTab('add-blog')}
                  className="w-full sm:w-auto px-4 md:px-6 py-2 md:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm md:text-base"
                >
                  Create New Post
                </button>
                <button
                  onClick={() => setActiveTab('manage-blog')}
                  className="w-full sm:w-auto px-4 md:px-6 py-2 md:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm md:text-base"
                >
                  Manage Posts
                </button>
              </div>
            </div>

          </div>
        );
      case 'add-blog':
        return <BlogForm />;
      case 'manage-blog':
        return <ManageBlog />;
      case 'contact-messages':
        return <ContactSubmissions />;
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Mobile Header */}
      <div className="md:hidden bg-gray-800 text-white p-3 sm:p-4 flex items-center justify-between sticky top-0 z-40">
        <h1 className="text-sm sm:text-lg font-bold truncate">Star Science Academy</h1>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg hover:bg-gray-700 flex-shrink-0"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      <div className="flex flex-col md:flex-row">
        {/* Mobile Sidebar */}
        <div className={`md:hidden fixed inset-0 z-50 ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-gray-800 text-white">
            <AdminSidebar 
              activeTab={activeTab} 
              setActiveTab={(tab) => {
                setActiveTab(tab);
                setIsMobileMenuOpen(false);
              }}
              onLogout={handleLogout}
            />
          </div>
        </div>

        {/* Desktop Sidebar */}
        <div className="hidden md:block">
          <AdminSidebar 
            activeTab={activeTab} 
            setActiveTab={setActiveTab}
            onLogout={handleLogout}
          />
        </div>
        
        <main className="flex-1 p-4 md:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;