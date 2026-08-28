import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/generate-post', async (req, res) => {
    try {
      const { topic } = req.body;
      if (!topic) {
        return res.status(400).json({ error: 'Topic is required' });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Analyze the search intent, competitor landscape, and ranking opportunity for the topic: "${topic}". 
Then, write a comprehensive, high-quality blog post. 

STRICT RULES FOR WRITING:
- Word Count: MUST be 1500+ words of pure, high-value content.
- Tone: Write exactly like an experienced, authoritative human expert in this niche. Be conversational but deeply insightful.
- No AI Slop: Absolutely NO generic phrases ("in today's digital age", "delve into", "tapestry", "unlock the power", "testament", "paramount", "in conclusion"). 
- Temporal Accuracy: ALWAYS use current years (2026-2027). Never reference outdated years like 2024. Content must be highly updated and real.
- Structure: Use short paragraphs (2-3 sentences max). Use clear <h2> and <h3> tags, bullet points, and bold text for scannability.
- Practicality: Include highly specific, actionable steps, concrete examples, and real-world scenarios. No fluff or repetition.
- Engagement: Hook the reader immediately to ensure they stay for at least 40+ seconds.
- Internal Linking: Provide 3 strategic internal linking suggestions naturally within the content.`,
        config: {
          systemInstruction: 'You are an elite, highly-paid human expert blogger. Your writing is crisp, punchy, deeply specific, and 100% free of AI clichés. You write massive, 1500+ word guides that rank #1 on Google for 2026 and 2027.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              seoTitle: { type: Type.STRING, description: 'An SEO optimized, click-worthy title (under 60 characters)' },
              metaDescription: { type: Type.STRING, description: 'A compelling meta description under 160 characters designed to maximize CTR' },
              searchIntentAnalysis: { type: Type.STRING, description: 'Brief summary of what the user is actually looking for when searching this topic' },
              content: { type: Type.STRING, description: 'The full blog post content in HTML format (using <h2>, <h3>, <p>, <ul>, etc.). Do not include <h1>. Structure for high readability.' }
            },
            required: ['seoTitle', 'metaDescription', 'searchIntentAnalysis', 'content']
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error('No text returned from Gemini');
      
      const result = JSON.parse(text);
      res.json(result);
    } catch (error: any) {
      console.error('Error generating post:', error);
      res.status(500).json({ error: error.message || 'Failed to generate post' });
    }
  });

  app.post('/api/optimize-post', async (req, res) => {
    try {
      const { content } = req.body;
      if (!content) {
        return res.status(400).json({ error: 'Post content is required' });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Act as a senior SEO editor. Analyze the following old blog post and provide concrete, ranking-focused upgrades. 
We need to improve its click-through rate (CTR), engagement, and overall SEO performance.

Old Post Content:
"""
${content}
"""`,
        config: {
          systemInstruction: 'You are an expert SEO content optimizer. Your goal is to take underperforming content and upgrade it to rank #1 on Google.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              suggestedTitles: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: '3 highly engaging, high-CTR alternative titles.'
              },
              improvedIntro: { type: Type.STRING, description: 'A rewritten, much stronger hook and introduction paragraph (in HTML) to reduce bounce rate.' },
              missingSections: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: '2-3 topics or <h2> sections that are missing and would make the post more comprehensive.' 
              },
              seoAdvice: { type: Type.STRING, description: 'Actionable SEO advice on how to upgrade this post for more traffic.' }
            },
            required: ['suggestedTitles', 'improvedIntro', 'missingSections', 'seoAdvice']
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error('No text returned from Gemini');
      
      const result = JSON.parse(text);
      res.json(result);
    } catch (error: any) {
      console.error('Error optimizing post:', error);
      res.status(500).json({ error: error.message || 'Failed to optimize post' });
    }
  });

  app.post('/api/generate-social', async (req, res) => {
    try {
      const { url } = req.body;
      if (!url) {
        return res.status(400).json({ error: 'URL or content is required' });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Generate social media posts for the following blog post or topic: "${url}".
Create 3 high-quality X (Twitter) posts and 2 Reddit posts.
STRICT RULES:
- Write extremely natural, non-spammy posts.
- Use a believable, curiosity-driven FOMO style to encourage real clicks and discussions, without sounding desperate or clickbaity.
- Always use the current year (2026 or 2027) to emphasize the freshness of the information. Never use 2024.
- Make them conversational and tailored perfectly to each platform's distinct culture (threads/value for X, authentic story/value for Reddit).`,
        config: {
          systemInstruction: 'You are an expert social media strategist for 2026-2027. You write authentic, highly engaging content that drives massive organic traffic. You avoid generic, spammy hooks.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              twitterPosts: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: 'List of X (Twitter) posts. Keep them under 280 characters.'
              },
              redditPosts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING, description: 'Catchy Reddit post title' },
                    content: { type: Type.STRING, description: 'Detailed Reddit post body content formatted with markdown' }
                  },
                  required: ['title', 'content']
                }
              }
            },
            required: ['twitterPosts', 'redditPosts']
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error('No text returned from Gemini');
      
      const result = JSON.parse(text);
      res.json(result);
    } catch (error: any) {
      console.error('Error generating social content:', error);
      res.status(500).json({ error: error.message || 'Failed to generate social content' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
