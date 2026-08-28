import React, { useState } from 'react';
import { Loader2, Search, Edit3, CheckCircle2, CloudUpload } from 'lucide-react';

export default function GeneratePost() {
  const [topic, setTopic] = useState('');
  const [loadingState, setLoadingState] = useState<'idle' | 'analyzing' | 'generating' | 'done'>('idle');
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    
    setLoadingState('analyzing');
    setError('');
    setResult(null);
    
    // Simulate initial search intent analysis delay for UX realism
    setTimeout(async () => {
      setLoadingState('generating');
      
      try {
        const res = await fetch('/api/generate-post', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ topic }),
        });
        
        const data = await res.json();
        
        if (!res.ok) {
          throw new Error(data.error || 'Failed to generate post');
        }
        
        setResult(data);
        setLoadingState('done');
      } catch (err: any) {
        setError(err.message);
        setLoadingState('idle');
      }
    }, 2000);
  };

  const handlePublish = () => {
    alert("This would trigger a WordPress REST API call to publish the post! (Configure credentials in Settings)");
  };

  return (
    <div className="p-8 max-w-5xl mx-auto pb-24">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Generate New Post</h1>
      <p className="text-gray-600 mb-8">Create high-quality, human-like blog posts optimized for SEO and readability.</p>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Topic or Target Keyword
        </label>
        <div className="flex space-x-4">
          <input
            type="text"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="e.g. How to start a minimalist lifestyle in 2024"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={loadingState !== 'idle' && loadingState !== 'done'}
          />
          <button
            onClick={handleGenerate}
            disabled={loadingState === 'analyzing' || loadingState === 'generating' || !topic.trim()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center shadow-sm"
          >
            {loadingState === 'analyzing' || loadingState === 'generating' ? (
              <Loader2 className="animate-spin mr-2" size={18} />
            ) : null}
            {loadingState === 'analyzing' ? 'Analyzing...' : loadingState === 'generating' ? 'Writing...' : 'Generate Post'}
          </button>
        </div>
        
        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg text-sm border border-red-100">
            {error}
          </div>
        )}
      </div>

      {/* Loading States Visualization */}
      {(loadingState === 'analyzing' || loadingState === 'generating') && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 flex flex-col items-center justify-center text-center space-y-6">
          <div className="flex items-center justify-center space-x-12">
            <div className={`flex flex-col items-center transition-opacity ${loadingState === 'analyzing' ? 'opacity-100' : 'opacity-50'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${loadingState === 'analyzing' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                {loadingState === 'analyzing' ? <Loader2 className="animate-spin" size={24} /> : <CheckCircle2 size={24} />}
              </div>
              <p className="font-medium text-gray-800">1. Search Intent Analysis</p>
              <p className="text-sm text-gray-500">Checking competitor content gaps</p>
            </div>
            
            <div className="w-16 h-px bg-gray-200"></div>
            
            <div className={`flex flex-col items-center transition-opacity ${loadingState === 'generating' ? 'opacity-100' : 'opacity-40'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${loadingState === 'generating' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`}>
                {loadingState === 'generating' ? <Loader2 className="animate-spin" size={24} /> : <Edit3 size={24} />}
              </div>
              <p className="font-medium text-gray-800">2. Human-Like Writing</p>
              <p className="text-sm text-gray-500">Applying anti-slop rules</p>
            </div>
          </div>
        </div>
      )}

      {result && loadingState === 'done' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="border-b border-gray-100 p-6 bg-gray-50">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-xl font-bold">Generated SEO Post</h2>
                <p className="text-sm text-gray-500 mt-1">Ready for review and publishing.</p>
              </div>
              <button 
                onClick={handlePublish}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center"
              >
                <CloudUpload size={16} className="mr-2" />
                Publish to WordPress
              </button>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mb-6 flex items-start">
              <Search className="text-blue-500 mt-0.5 mr-3 flex-shrink-0" size={18} />
              <div>
                <h3 className="text-sm font-bold text-blue-900 uppercase tracking-wider mb-1">Search Intent Analysis</h3>
                <p className="text-sm text-blue-800">{result.searchIntentAnalysis}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">SEO Title (H1)</span>
                <p className="font-medium text-lg text-gray-900">{result.seoTitle}</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Meta Description</span>
                <p className="text-sm text-gray-700">{result.metaDescription}</p>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            <div className="max-w-none text-gray-800 leading-relaxed space-y-4" dangerouslySetInnerHTML={{ 
              __html: result.content
                .replace(/<h2/g, '<h2 class="text-2xl font-bold mt-8 mb-4 text-gray-900"')
                .replace(/<h3/g, '<h3 class="text-xl font-bold mt-6 mb-3 text-gray-900"')
                .replace(/<p/g, '<p class="mb-4"')
                .replace(/<ul/g, '<ul class="list-disc pl-6 mb-4 space-y-2"')
                .replace(/<ol/g, '<ol class="list-decimal pl-6 mb-4 space-y-2"')
                .replace(/<li/g, '<li class="text-gray-700"')
                .replace(/<a /g, '<a class="text-blue-600 hover:underline" ')
            }} />
          </div>
        </div>
      )}
    </div>
  );
}
