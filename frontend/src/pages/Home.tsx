import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wand2, Sparkles, Code, Palette } from 'lucide-react';
import axios from "axios";
import { BACKEND_URL } from '../config';

export function Home() {
  const [prompt, setPrompt] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      navigate('/builder', { state: { prompt } });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-4xl w-full relative z-10">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6 relative">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-lg opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 p-4 rounded-full shadow-2xl">
                <Wand2 className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-6 leading-tight">
            Website Builder
            <span className="block text-4xl mt-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Powered by AI
            </span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Transform your ideas into beautiful, functional websites with the power of artificial intelligence. 
            Just describe your vision, and watch it come to life.
          </p>
          
          {/* Feature highlights */}
          <div className="flex justify-center gap-8 mt-8">
            <div className="flex items-center gap-2 text-slate-400">
              <Code className="w-5 h-5 text-purple-400" />
              <span className="text-sm font-medium">Clean Code</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Palette className="w-5 h-5 text-pink-400" />
              <span className="text-sm font-medium">Modern Design</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Sparkles className="w-5 h-5 text-blue-400" />
              <span className="text-sm font-medium">AI Powered</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-2xl p-8 relative overflow-hidden">
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl"></div>
            
            <div className="relative z-10">
              <label htmlFor="prompt" className="block text-lg font-semibold text-slate-200 mb-4">
                Describe your website
              </label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="I want to build a modern portfolio website with a dark theme, showcasing my projects with smooth animations and a contact form..."
                className="w-full h-40 p-6 bg-slate-900/70 text-slate-100 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 resize-none placeholder-slate-400 text-lg leading-relaxed transition-all duration-200 backdrop-blur-sm"
              />
              <button
                type="submit"
                disabled={!prompt.trim()}
                className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-slate-600 disabled:to-slate-700 disabled:cursor-not-allowed text-white py-4 px-8 rounded-xl font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-purple-500/25 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"
              >
                <Wand2 className="w-5 h-5" />
                Start Building My Website
              </button>
            </div>
          </div>
          
          {/* Additional info */}
          <div className="text-center">
            <p className="text-sm text-slate-400">
              No coding experience required • Get started in seconds • Powered by advanced AI
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}