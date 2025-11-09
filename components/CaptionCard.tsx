
import React, { useState } from 'react';

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

interface CaptionCardProps {
  text: string;
}

export const CaptionCard: React.FC<CaptionCardProps> = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-gray-800/60 p-5 rounded-xl shadow-lg flex justify-between items-start space-x-4 border border-gray-700 backdrop-blur-sm">
      <p className="text-gray-300 whitespace-pre-wrap flex-1 leading-relaxed">{text}</p>
      <div className="relative">
        <button 
          onClick={handleCopy} 
          className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-all duration-200"
          aria-label={copied ? 'Texto Copiado' : 'Copiar Texto'}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </button>
        {copied && (
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-md shadow-lg transition-opacity duration-300">
            Copiado!
          </span>
        )}
      </div>
    </div>
  );
};
