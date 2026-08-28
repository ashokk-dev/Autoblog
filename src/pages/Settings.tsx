import React, { useState } from 'react';
import { Save, AlertCircle } from 'lucide-react';

export default function Settings() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto pb-24">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Platform Settings</h1>
      <p className="text-gray-600 mb-8">Configure your external integrations and publishing destinations.</p>
      
      <form onSubmit={handleSave} className="space-y-8">
        
        {/* WordPress Settings */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3 text-blue-600 font-bold">W</div>
              <h2 className="text-xl font-bold">WordPress Integration</h2>
            </div>
            <span className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full border border-gray-200">REST API</span>
          </div>
          <p className="text-sm text-gray-500 mb-6">Connect your WordPress site to enable one-click publishing directly from the Generate Post screen.</p>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">WordPress Site URL</label>
                <input 
                  type="url" 
                  placeholder="https://yourblog.com" 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Admin Username</label>
                <input 
                  type="text" 
                  placeholder="admin_user" 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Application Password</label>
              <input 
                type="password" 
                placeholder="•••• •••• •••• ••••" 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-mono"
              />
              <p className="text-xs text-gray-500 mt-2">To generate an Application Password, go to your WordPress Admin dashboard &gt; Users &gt; Profile &gt; Application Passwords.</p>
            </div>
          </div>
        </div>

        {/* Supabase Database Settings */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center mr-3 text-emerald-600 font-bold">S</div>
              <h2 className="text-xl font-bold">Supabase Database</h2>
            </div>
            <span className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full border border-gray-200">PostgreSQL</span>
          </div>
          <p className="text-sm text-gray-500 mb-6">Connect your Supabase project to securely store your generated posts, settings, and basic performance metrics.</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project URL</label>
              <input 
                type="url" 
                placeholder="https://your-project.supabase.co" 
                defaultValue={import.meta.env.VITE_SUPABASE_URL || ''}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-mono text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project API Key (anon/public)</label>
              <input 
                type="password" 
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." 
                defaultValue={import.meta.env.VITE_SUPABASE_ANON_KEY || ''}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-mono text-sm"
              />
              <p className="text-xs text-gray-500 mt-2">Find these in your Supabase Dashboard &gt; Project Settings &gt; API. (Alternatively, set these via the AI Studio Secrets panel).</p>
            </div>
          </div>
        </div>

        {/* Google Search Console */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center mr-3 text-orange-600 font-bold">G</div>
              <h2 className="text-xl font-bold">Google Search Console</h2>
            </div>
            <span className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full border border-gray-200">Analytics API</span>
          </div>
          <p className="text-sm text-gray-500 mb-6">Connect GSC to unlock the "Optimize Old Posts" tool with real, live ranking and CTR data.</p>
          
          <div className="bg-gray-50 p-5 rounded-lg border border-gray-200 flex items-start">
            <AlertCircle className="text-gray-400 mt-0.5 mr-3 flex-shrink-0" size={18} />
            <div className="w-full">
              <h3 className="text-sm font-medium text-gray-800">Connection Status</h3>
              <p className="text-sm text-gray-600 mt-1 mb-4">Not connected. Click below to authenticate via Google OAuth and grant read-only access to your Search Console properties.</p>
              <button type="button" className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm inline-flex items-center w-full justify-center md:w-auto">
                <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Sign in with Google
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors shadow-sm flex items-center"
          >
            <Save size={18} className="mr-2" />
            Save Configuration
          </button>
        </div>
        
        {saved && (
          <div className="p-4 bg-green-50 text-green-700 rounded-lg text-sm border border-green-200 text-center font-medium animate-in fade-in slide-in-from-bottom-2">
            Settings saved successfully!
          </div>
        )}
      </form>
    </div>
  );
}
