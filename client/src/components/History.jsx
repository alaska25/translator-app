import { useEffect, useState } from 'react';
import axios from 'axios';

export default function History({ refreshKey }) {
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    const res = await axios.get('http://localhost:5000/api/translate/history');
    setHistory(res.data);
  };

  useEffect(() => { fetchHistory(); }, [refreshKey]);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/translate/${id}`);
    setHistory(prev => prev.filter(h => h._id !== id));
  };

  if (!history.length) return (
    <p className="text-sm text-gray-400 text-center py-8">No translations yet.</p>
  );

  return (
    <div className="space-y-3">
      {history.map(item => (
        <div key={item._id} className="bg-white border border-gray-100 rounded-xl p-4 text-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
              {item.sourceLang} → {item.targetLang}
            </span>
            <button
              onClick={() => handleDelete(item._id)}
              className="text-gray-300 hover:text-red-400 text-xs transition"
            >
              ✕
            </button>
          </div>
          <p className="text-gray-600 mb-1">{item.sourceText}</p>
          <p className="text-blue-700 font-medium">{item.translatedText}</p>
        </div>
      ))}
    </div>
  );
}