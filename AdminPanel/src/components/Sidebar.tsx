import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  HiOutlineHome, 
  HiOutlineUsers, 
  HiOutlineChartBarSquare,
  HiOutlineCog6Tooth,
  HiOutlineXMark 
} from 'react-icons/hi2';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: HiOutlineHome },
    { name: 'Leads', href: '/leads', icon: HiOutlineUsers },
    { name: 'Analytics', href: '/analytics', icon: HiOutlineChartBarSquare },
    { name: 'Settings', href: '/settings', icon: HiOutlineCog6Tooth },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">U</span>
                </div>
              </div>
              <div className="ml-3">
                <h1 className="text-lg font-semibold text-gray-900">Unsquare</h1>
              </div>
            </div>
            
            {/* Close button for mobile */}
            <button
              className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
              onClick={toggleSidebar}
            >
              <HiOutlineXMark className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
                onClick={() => {
                  // Close mobile sidebar when clicking on a link
                  if (window.innerWidth < 1024) {
                    toggleSidebar();
                  }
                }}
              >
                <item.icon className="h-5 w-5 mr-3" />
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200">
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-gray-900 mb-1">
                Need help?
              </h3>
              <p className="text-xs text-gray-600 mb-2">
                Contact support for assistance
              </p>
              <button className="text-xs bg-primary-600 text-white px-3 py-1 rounded-md hover:bg-primary-700 transition-colors duration-200">
                Get Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
