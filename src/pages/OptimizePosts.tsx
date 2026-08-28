import React, { useState } from 'react';
import { Loader2, TrendingUp, AlertCircle } from 'lucide-react';

export default function OptimizePosts() {
  const [content, setContent] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleOptimize = async () => {
    if (!content.trim()) return;
    
    setIsOptimizing(true);
    setError('');
    
    try {
      const res = await fetch('/api/optimize-post', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to optimize post');
      }
      
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto pb-24">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Optimize Old Posts</h1>
      <p className="text-gray-600 mb-8">Analyze your underperforming content and get concrete, ranking-focused upgrades.</p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-4">
            <label className="block text-sm font-medium text-gray-700">
              Paste Old Post Content
            </label>
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">Text or HTML</span>
          </div>
          <textarea
            className="flex-1 w-full border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
            placeholder="Paste the text of a blog post that has high impressions but low clicks..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          ></textarea>
          
          <button
            onClick={handleOptimize}
            disabled={isOptimizing || !content.trim()}
            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center shadow-sm"
          >
            {isOptimizing ? (
              <>
                <Loader2 className="animate-spin mr-2" size={18} />
                Analyzing SEO Potential...
              </>
            ) : (
              <>
                <TrendingUp size={18} className="mr-2" />
                Generate Upgrades
              </>
            )}
          </button>
          
          {error && (
            <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg text-sm border border-red-100 flex items-start">
              <AlertCircle size={16} className="mr-2 mt-0.5" />
              {error}
            </div>
          )}
        </div>

        {/* Results Section */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden h-[600px] overflow-y-auto">
          {!result && !isOptimizing && (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 p-8 text-center">
              <TrendingUp size={48} className="text-gray-300 mb-4" />
              <p className="font-medium text-gray-700">No optimizations yet</p>
              <p className="text-sm mt-2">Paste your content and click Generate Upgrades to see actionable SEO advice, better titles, and a rewritten hook.</p>
            </div>
          )}
          
          {isOptimizing && (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <Loader2 size={48} className="text-blue-500 animate-spin mb-4" />
              <p className="font-medium text-gray-700 animate-pulse">Running Competitor & Ranking Analysis...</p>
            </div>
          )}
          
          {result && (
            <div className="p-6 space-y-8">
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">High-CTR Title Alternatives</h3>
                <ul className="space-y-2">
                  {result.suggestedTitles?.map((title: string, i: number) => (
                    <li key={i} className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm font-medium text-gray-900 flex items-start">
                      <span className="text-blue-500 font-bold mr-3">{i+1}.</span>
                      {title}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Stronger Introduction (Hook)</h3>
                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                  <div className="text-gray-800 leading-relaxed space-y-3" dangerouslySetInnerHTML={{ 
                    __html: result.improvedIntro
                      .replace(/<p/g, '<p class="mb-3"')
                      .replace(/<strong/g, '<strong class="font-bold text-gray-900"') 
                  }} />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Missing Sections (Content Gap)</h3>
                <ul className="space-y-2">
                  {result.missingSections?.map((section: string, i: number) => (
                    <li key={i} className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm text-gray-800 flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 mr-3 flex-shrink-0"></div>
                      <span>{section}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Overall SEO Advice</h3>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-blue-900 text-sm leading-relaxed">
                  {result.seoAdvice}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
