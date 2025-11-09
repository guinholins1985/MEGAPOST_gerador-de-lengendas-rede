
import React, { useState } from 'react';

const SOCIAL_PLATFORMS = ['Instagram', 'Facebook', 'WhatsApp'];

interface CaptionFormProps {
  onGenerate: (topic: string, platforms: string[]) => void;
  isLoading: boolean;
}

export const CaptionForm: React.FC<CaptionFormProps> = ({ onGenerate, isLoading }) => {
  const [topic, setTopic] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['Instagram']);

  const handlePlatformChange = (platform: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic && selectedPlatforms.length > 0) {
      onGenerate(topic, selectedPlatforms);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-800/50 p-6 rounded-xl shadow-2xl border border-gray-700 space-y-6">
      <div>
        <label htmlFor="topic" className="block text-sm font-medium text-gray-300 mb-2">
          Sobre o que é o seu post?
        </label>
        <textarea
          id="topic"
          rows={4}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full bg-gray-900 border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 placeholder-gray-500"
          placeholder="Ex: Lançamento de um novo tênis de corrida com tecnologia de amortecimento..."
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-3">
          Para quais redes sociais?
        </label>
        <div className="flex flex-wrap gap-3">
          {SOCIAL_PLATFORMS.map(platform => (
            <div key={platform}>
              <input
                type="checkbox"
                id={platform}
                value={platform}
                checked={selectedPlatforms.includes(platform)}
                onChange={() => handlePlatformChange(platform)}
                className="sr-only peer"
              />
              <label
                htmlFor={platform}
                className="px-4 py-2 rounded-full border border-gray-600 cursor-pointer transition-all duration-200 peer-checked:bg-indigo-600 peer-checked:border-indigo-500 peer-checked:text-white hover:bg-gray-700"
              >
                {platform}
              </label>
            </div>
          ))}
        </div>
      </div>
      <button
        type="submit"
        disabled={isLoading || !topic || selectedPlatforms.length === 0}
        className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:from-purple-600 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Gerando...</span>
          </>
        ) : (
          <span>Gerar Legendas</span>
        )}
      </button>
    </form>
  );
};
