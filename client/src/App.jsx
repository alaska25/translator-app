import { useState } from 'react';
import TranslatorForm from './components/TranslatorForm';
import History from './components/History';

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-semibold text-gray-800 mb-1">Translator</h1>
        <p className="text-sm text-gray-400 mb-8">Powered by LibreTranslate + MongoDB</p>

        <TranslatorForm onTranslated={() => setRefreshKey(k => k + 1)} />

        <h2 className="text-sm font-medium text-gray-500 mt-10 mb-4">Translation History</h2>
        <History refreshKey={refreshKey} />
      </div>
    </div>
  );
}