import { useState } from 'react';
import axios from 'axios';

const LANGUAGES = [
  { code: 'auto', label: 'Auto-detect' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Spanish' },
  { code: 'fr', label: 'French' },
  { code: 'de', label: 'German' },
  { code: 'ja', label: 'Japanese' },
  { code: 'zh', label: 'Chinese' },
  { code: 'ar', label: 'Arabic' },
  { code: 'pt', label: 'Portuguese' },
];

export default function TranslatorForm({ onTranslated }) {
  const [text, setText] = useState('');
  const [source, setSource] = useState('auto');
  const [target, setTarget] = useState('es');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTranslate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/translate', {
        text, source, target
      });
      setResult(res.data.translatedText);
      onTranslated?.(); // refresh history
    } catch {
      setError('Translation failed. Check your API key or try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
      <div className="flex gap-3">
        <div className="flex-1">
          <label className="text-xs text-gray-500 mb-1 block">From</label>
          <select
            value={source}
            onChange={e => setSource(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
          >
            {LANGUAGES.map(l => (
              <option key={l.code} value={l.code}>{l.label}</option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="text-xs text-gray-500 mb-1 block">To</label>
          <select
            value={target}
            onChange={e => setTarget(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
          >
            {LANGUAGES.filter(l => l.code !== 'auto').map(l => (
              <option key={l.code} value={l.code}>{l.label}</option>
            ))}
          </select>
        </div>
      </div>

      <textarea
        rows={5}
        placeholder="Enter text to translate..."
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-200"
      />

      <button
        onClick={handleTranslate}
        disabled={loading || !text.trim()}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-sm disabled:opacity-50 transition"
      >
        {loading ? 'Translating...' : 'Translate'}
      </button>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      {result && (
        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
          <p className="text-xs text-blue-400 mb-1">Translation</p>
          <p className="text-gray-800 text-sm whitespace-pre-wrap">{result}</p>
        </div>
      )}
    </div>
  );
}