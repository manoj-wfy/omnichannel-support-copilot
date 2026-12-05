'use client';

import { useState } from 'react';

export default function TicketDashboard() {
  const [ticketMessage, setTicketMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ sentiment: string; suggestedReply: string } | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!ticketMessage) {
      setError('Please enter a customer message.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/generate-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: ticketMessage }),
      });

      if (!response.ok) throw new Error('Failed to generate reply');

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Incoming Ticket</h2>
        <textarea
          className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-700"
          placeholder="Paste the customer's message here..."
          value={ticketMessage}
          onChange={(e) => setTicketMessage(e.target.value)}
        />
        
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={`mt-4 w-full py-3 rounded-lg text-white font-medium transition-colors ${
            loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? 'Analyzing Ticket...' : 'Generate AI Reply'}
        </button>

        {error && <p className="mt-3 text-red-500 text-sm">{error}</p>}
      </div>

      {result && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sentiment Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 col-span-1">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Customer Sentiment</h3>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${
              result.sentiment === 'Positive' ? 'bg-green-100 text-green-800' :
              result.sentiment === 'Negative' ? 'bg-red-100 text-red-800' :
              'bg-yellow-100 text-yellow-800'
            }`}>
              {result.sentiment}
            </span>
          </div>

          {/* Suggested Reply Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 md:col-span-2">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Suggested Reply</h3>
            <div className="p-4 bg-gray-50 rounded-lg text-gray-700 text-sm leading-relaxed">
              {result.suggestedReply}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}