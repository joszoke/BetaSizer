
import React from 'react';
import { RecommendationResult } from '../types';

interface ResultsProps {
  result: RecommendationResult;
  onReset: () => void;
}

const Results: React.FC<ResultsProps> = ({ result, onReset }) => {
  // Simple markdown-ish to HTML parser for the result text
  const formattedText = result.text.split('\n').map((line, i) => {
    if (line.startsWith('### ')) {
      return <h3 key={i} className="text-xl font-bold mt-6 mb-3 text-stone-800 border-b pb-1">{line.replace('### ', '')}</h3>;
    }
    if (line.startsWith('## ')) {
      return <h2 key={i} className="text-2xl font-bold mt-8 mb-4 text-orange-800">{line.replace('## ', '')}</h2>;
    }
    if (line.startsWith('**') && line.endsWith('**')) {
      return <p key={i} className="font-bold text-stone-700 mt-2">{line.replace(/\*\*/g, '')}</p>;
    }
    if (line.trim().startsWith('-')) {
      return <li key={i} className="ml-5 list-disc mb-1">{line.replace('-', '').trim()}</li>;
    }
    return line.trim() ? <p key={i} className="mb-3 text-stone-600 leading-relaxed">{line}</p> : <div key={i} className="h-2"></div>;
  });

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-stone-900 px-8 py-10 text-white relative">
        <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none">
          <svg viewBox="0 0 100 100" className="fill-current text-white"><path d="M50,10 L10,90 L90,90 Z" /></svg>
        </div>
        <h2 className="text-4xl font-bold mb-2">YOUR BETA IS READY</h2>
        <p className="text-stone-400 font-medium">Expert recommendations based on your unique profile.</p>
      </div>
      
      <div className="p-8">
        <div className="prose prose-stone max-w-none">
          {formattedText}
        </div>

        {result.sources.length > 0 && (
          <div className="mt-12 pt-8 border-t border-stone-100">
            <h4 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Research & Sources</h4>
            <div className="flex flex-wrap gap-2">
              {result.sources.map((source, idx) => (
                <a 
                  key={idx} 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1 bg-stone-50 border border-stone-200 rounded-full text-xs text-stone-600 hover:bg-orange-50 hover:border-orange-200 hover:text-orange-700 transition-colors"
                >
                  <span className="truncate max-w-[200px]">{source.title}</span>
                  <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <button 
            onClick={onReset}
            className="px-8 py-3 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-800 transition-all transform hover:scale-105 active:scale-95 shadow-lg"
          >
            Start Over
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
