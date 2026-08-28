import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home, FileText, TrendingUp, Share2, Settings as SettingsIcon, BarChart2 } from 'lucide-react';

import Dashboard from './pages/Dashboard';
import GeneratePost from './pages/GeneratePost';
import OptimizePosts from './pages/OptimizePosts';
import SocialContent from './pages/SocialContent';
import Settings from './pages/Settings';

export default function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-50 text-gray-900">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-6 border-b border-gray-100 flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
              AE
            </div>
            <span className="text-xl font-bold">AutoBlog Engine</span>
          </div>
          
          <nav className="flex-1 p-4 space-y-1">
            <NavItem to="/" icon={<Home size={20} />} label="Dashboard" />
            <NavItem to="/generate" icon={<FileText size={20} />} label="Generate Post" />
            <NavItem to="/optimize" icon={<TrendingUp size={20} />} label="Optimize Posts" />
            <NavItem to="/social" icon={<Share2 size={20} />} label="Social Generator" />
          </nav>
          
          <div className="p-4 border-t border-gray-100">
            <NavItem to="/settings" icon={<SettingsIcon size={20} />} label="Settings" />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/generate" element={<GeneratePost />} />
            <Route path="/optimize" element={<OptimizePosts />} />
            <Route path="/social" element={<SocialContent />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  // Simple nav item without active state for now to keep it straightforward
  return (
    <Link
      to={to}
      className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors"
    >
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  );
}
