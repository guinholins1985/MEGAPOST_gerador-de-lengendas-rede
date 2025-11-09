
import React, { useState } from 'react';
import { Header } from './components/Header';
import { CaptionForm } from './components/CaptionForm';
import { CaptionCard } from './components/CaptionCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { generateCaptions } from './services/geminiService';

const App: React.FC = () => {
  const [captions, setCaptions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateCaptions = async (topic: string, platforms: string[]) => {
    if (!topic.trim()) {
      setError('Por favor, insira um tópico para gerar as legendas.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setCaptions([]);

    try {
      const result = await generateCaptions(topic, platforms);
      setCaptions(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocorreu um erro desconhecido.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-gray-400 mb-8">
            Descreva o seu post, escolha as redes sociais e deixe a IA criar legendas perfeitas para você.
          </p>
          <CaptionForm onGenerate={handleGenerateCaptions} isLoading={isLoading} />

          <div className="mt-10">
            {isLoading && <LoadingSpinner />}
            {error && (
              <div className="bg-red-900/50 text-red-300 p-4 rounded-lg text-center">
                <strong>Erro:</strong> {error}
              </div>
            )}
            {captions.length > 0 && (
              <div className="space-y-6">
                 <h2 className="text-2xl font-bold text-center text-gray-200">Legendas Geradas</h2>
                {captions.map((caption, index) => (
                  <CaptionCard key={index} text={caption} />
                ))}
              </div>
            )}
             {!isLoading && !error && captions.length === 0 && (
                <div className="text-center text-gray-500 mt-16">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                  <p className="mt-4 text-lg">Suas legendas aparecerão aqui.</p>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
