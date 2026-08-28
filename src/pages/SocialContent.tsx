import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function SocialContent() {
  const [url, setUrl] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!url.trim()) return;
    
    setIsGenerating(true);
    setError('');
    
    try {
      const res = await fetch('/api/generate-social', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate social content');
      }
      
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto pb-24">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Social Content Generator</h1>
      <p className="text-gray-600 mb-8">Generate highly engaging, FOMO-style posts for X (Twitter) and Reddit to drive traffic to your blog.</p>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Blog Post URL or Content
        </label>
        <div className="flex space-x-4">
          <input
            type="text"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="Paste your blog post URL or text here..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !url.trim()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center"
          >
            {isGenerating ? (
              <>
                <Loader2 className="animate-spin mr-2" size={18} />
                Generating...
              </>
            ) : (
              'Generate Posts'
            )}
          </button>
        </div>
        
        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg text-sm border border-red-100">
            {error}
          </div>
        )}
      </div>

      {result && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="border-b border-gray-100 p-4 bg-gray-50 flex items-center">
              <svg className="w-5 h-5 mr-2 text-gray-700" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <h2 className="text-lg font-bold">X (Twitter) Posts</h2>
            </div>
            <div className="p-6 space-y-6">
              {result.twitterPosts?.map((post: string, idx: number) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200 relative group">
                  <p className="whitespace-pre-wrap">{post}</p>
                  <button 
                    className="absolute top-2 right-2 p-2 bg-white rounded-md shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-100"
                    onClick={() => navigator.clipboard.writeText(post)}
                  >
                    Copy
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="border-b border-gray-100 p-4 bg-gray-50 flex items-center">
              <div className="w-5 h-5 mr-2 rounded-full bg-orange-500"></div>
              <h2 className="text-lg font-bold">Reddit Posts</h2>
            </div>
            <div className="p-6 space-y-6">
              {result.redditPosts?.map((post: any, idx: number) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200 relative group">
                  <h3 className="font-bold mb-2">{post.title}</h3>
                  <p className="whitespace-pre-wrap text-sm">{post.content}</p>
                  <button 
                    className="absolute top-2 right-2 p-2 bg-white rounded-md shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-100"
                    onClick={() => navigator.clipboard.writeText(`${post.title}\n\n${post.content}`)}
                  >
                    Copy
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
