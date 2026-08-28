import React from 'react';
import { BarChart2, FileText, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <Link 
          to="/generate" 
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Generate New Post
        </Link>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Visitors" value="0" icon={<Users className="text-blue-500" />} />
        <StatCard title="Total Clicks" value="0" icon={<BarChart2 className="text-green-500" />} />
        <StatCard title="Total Posts" value="0" icon={<FileText className="text-purple-500" />} />
        <StatCard title="Avg. Time on Page" value="0s" icon={<TrendingUp className="text-orange-500" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Posts */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Recent Posts</h2>
            <Link to="/settings" className="text-blue-600 text-sm hover:underline">View All</Link>
          </div>
          <div className="text-center py-12 text-gray-500">
            <p>No posts generated yet.</p>
            <p className="text-sm mt-2">Generate your first SEO-optimized post!</p>
          </div>
        </div>

        {/* Action Center */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-6">Action Center</h2>
          <div className="space-y-4">
            <ActionCard 
              title="Optimize Old Posts" 
              description="Analyze GSC data to find posts with high impressions but low clicks."
              linkTo="/optimize"
            />
            <ActionCard 
              title="Generate Social Content" 
              description="Create X and Reddit posts for your existing blog content."
              linkTo="/social"
            />
            <ActionCard 
              title="Connect Search Console" 
              description="Link your Google Search Console to get real traffic data."
              linkTo="/settings"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
      <div className="p-3 bg-gray-50 rounded-lg">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  )
}

function ActionCard({ title, description, linkTo }: { title: string, description: string, linkTo: string }) {
  return (
    <Link to={linkTo} className="block p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
      <h3 className="font-bold text-gray-900">{title}</h3>
      <p className="text-sm text-gray-600 mt-1">{description}</p>
    </Link>
  )
}
