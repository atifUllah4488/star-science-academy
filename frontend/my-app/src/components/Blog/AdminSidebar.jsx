const AdminSidebar = ({ activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'add-blog', label: 'Add Blog', icon: '✏️' },
    { id: 'manage-blog', label: 'Blog Posts', icon: '📝' },
    { id: 'contact-messages', label: 'Contact Messages', icon: '✉️' },
  ];

  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col h-full">
      {/* Logo/Brand */}
      <div className="p-4 sm:p-6 border-b border-gray-700">
        <h1 className="text-lg sm:text-xl font-bold">Star Science Academy</h1>
        <p className="text-xs sm:text-sm text-gray-400 mt-1">Admin Panel</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 sm:p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? 'bg-green-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <span className="text-lg sm:text-xl">{item.icon}</span>
                <span className="text-sm sm:text-base">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Info & Logout */}
      <div className="p-3 sm:p-4 border-t border-gray-700 bg-gray-800">
        <div className="mb-3 sm:mb-4">
          <p className="text-xs sm:text-sm font-medium">Admin User</p>
          <p className="text-xs text-gray-400 truncate">admin@starscienceacademy.com</p>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm sm:text-base"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;