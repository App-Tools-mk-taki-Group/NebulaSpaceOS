import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Languages, ArrowLeftRight } from "lucide-react";

interface TranslationResponse {
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
}

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'zh', name: 'Chinese' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ru', name: 'Russian' }
];

export default function Translator() {
  const [sourceText, setSourceText] = useState('');
  const [fromLang, setFromLang] = useState('en');
  const [toLang, setToLang] = useState('es');
  const [translationResult, setTranslationResult] = useState('');

  const translateMutation = useMutation({
    mutationFn: async (data: { text: string; from: string; to: string }) => {
      const response = await apiRequest('POST', '/api/translate', data);
      return response.json() as Promise<TranslationResponse>;
    },
    onSuccess: (data) => {
      setTranslationResult(data.translatedText);
    },
    onError: () => {
      setTranslationResult('Translation failed. Please try again.');
    }
  });

  const handleTranslate = () => {
    if (sourceText.trim()) {
      translateMutation.mutate({
        text: sourceText,
        from: fromLang,
        to: toLang
      });
    }
  };

  const swapLanguages = () => {
    setFromLang(toLang);
    setToLang(fromLang);
    setSourceText(translationResult);
    setTranslationResult(sourceText);
  };

  return (
    <div className="translator-app text-white p-4">
      <div className="mb-6 text-center">
        <Languages className="w-8 h-8 mx-auto mb-2 text-purple-400" />
        <h2 className="text-xl font-bold">Universal Translator</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block mb-2 font-medium">From:</label>
          <select
            value={fromLang}
            onChange={(e) => setFromLang(e.target.value)}
            className="w-full p-2 bg-cosmic-800 rounded-lg border border-cosmic-600 text-white"
            data-testid="select-from-language"
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block mb-2 font-medium">To:</label>
          <select
            value={toLang}
            onChange={(e) => setToLang(e.target.value)}
            className="w-full p-2 bg-cosmic-800 rounded-lg border border-cosmic-600 text-white"
            data-testid="select-to-language"
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <button
          onClick={swapLanguages}
          className="p-2 bg-cosmic-600 hover:bg-cosmic-500 rounded-lg transition-colors"
          data-testid="button-swap-languages"
        >
          <ArrowLeftRight className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block mb-2 font-medium">Source Text:</label>
          <textarea
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            className="w-full h-32 p-3 bg-cosmic-800 rounded-lg border border-cosmic-600 resize-none text-white"
            placeholder="Enter text to translate..."
            data-testid="textarea-source-text"
          />
        </div>
        <div>
          <label className="block mb-2 font-medium">Translation:</label>
          <div
            className="w-full h-32 p-3 bg-cosmic-800 rounded-lg border border-cosmic-600 overflow-auto text-cosmic-100"
            data-testid="translation-result"
          >
            {translateMutation.isPending ? 'Translating...' : translationResult || 'Translation will appear here...'}
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={handleTranslate}
          disabled={!sourceText.trim() || translateMutation.isPending}
          className="px-6 py-2 bg-purple-600 hover:bg-purple-500 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-medium transition-colors"
          data-testid="button-translate"
        >
          <Languages className="w-4 h-4 mr-2 inline" />
          {translateMutation.isPending ? 'Translating...' : 'Translate'}
        </button>
      </div>
    </div>
  );
}
