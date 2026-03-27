import { useState } from 'react';
import Navbar from '../components/Navbar';
import LanguageSelector from '../components/LanguageSelector';
import { motion } from 'framer-motion';
import { Loader2, AlertCircle, CheckCircle, Zap } from 'lucide-react';

const Dashboard = () => {
  const [code, setCode] = useState(`function quickSort(arr) {
  // Write your code here
}`);
  const [language, setLanguage] = useState('javascript');
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleReview = async () => {
    if (!code.trim()) {
      setError('Please write some code first');
      return;
    }

    setLoading(true);
    setError('');
    setReview(null);

    try {
      const response = await fetch('http://localhost:3000/ai/get-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language }),
      });

      if (!response.ok) throw new Error(`Server error: ${response.status}`);

      const data = await response.json();
      setReview(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Review failed - check backend');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start bg-[#0d1117] text-white p-8">
      <Navbar />
      
      {/* Main Container */}
      <div className="w-full max-w-6xl px-4 flex flex-col gap-8 py-12">
        
        {/* Title */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            AI Code Review
          </h1>
          <LanguageSelector language={language} onLanguageChange={setLanguage} />
        </motion.div>

        {/* Code Editor */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full"
        >
          <label className="block text-xl font-semibold mb-4 text-gray-200">Your Code</label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Paste or write your code here..."
            className="w-full h-80 p-6 bg-black border border-gray-600 rounded-2xl text-green-400 font-mono text-lg leading-relaxed resize-vertical focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </motion.div>

        {/* Review Button - Center */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex justify-center"
        >
          <button
            onClick={handleReview}
            disabled={loading}
            className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 whitespace-nowrap"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                <span>Reviewing...</span>
              </>
            ) : (
              <>
                <Zap className="w-6 h-6" />
                <span>🚀 Review Code</span>
              </>
            )}
          </button>
        </motion.div>

        {/* Output Panel - Full Width */}
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: review || error ? 1 : 0, height: review || error ? 'auto' : 0 }}
          className="w-full"
        >
          {error && (
            <div className="w-full min-h-[300px] bg-red-900/30 border-2 border-red-500/50 rounded-2xl p-8 flex items-center justify-center">
              <div className="text-center max-w-2xl">
                <AlertCircle className="w-24 h-24 text-red-400 mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-red-200 mb-4">Review Failed</h3>
                <p className="text-xl text-red-300 mb-8">{error}</p>
                <p className="text-lg text-red-400 opacity-80">Check browser console and ensure backend is running on port 3000</p>
              </div>
            </div>
          )}

          {review && (
            <div className="w-full min-h-[400px] bg-black p-8 rounded-3xl border border-gray-700 shadow-2xl overflow-auto font-mono text-sm leading-relaxed">
              <div className="mb-8 pb-6 border-b border-gray-800">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="text-green-400 font-bold text-xl">Review Complete</span>
                </div>
                <span className="text-blue-400 font-mono uppercase tracking-wider opacity-80">{language.toUpperCase()}</span>
              </div>
              
              <div className="space-y-6">
                {typeof review === 'object' && review.review ? (
                  <pre className="whitespace-pre-wrap break-words text-green-400 bg-gray-900/50 p-6 rounded-2xl border border-gray-600 overflow-auto">
                    {review.review}
                  </pre>
                ) : (
                  <pre className="whitespace-pre-wrap break-words text-green-400 bg-gray-900/50 p-6 rounded-2xl border border-gray-600 overflow-auto max-h-[60vh]">
                    {typeof review === 'string' ? review : JSON.stringify(review, null, 2)}
                  </pre>
                )}
              </div>
            </div>
          )}
        </motion.div>

        {!review && !error && !loading && (
          <motion.div 
            className="w-full flex flex-col items-center justify-center py-32 text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-8xl mb-12 animate-pulse">⚡</div>
            <h2 className="text-4xl font-bold mb-6 text-white text-center">Ready for Review</h2>
            <p className="text-2xl opacity-80 mb-12 text-center max-w-3xl leading-relaxed">
              Write or paste your code above and click the blue "Review Code" button to get instant AI analysis
            </p>
            
            {/* Prominent Center Button */}
            <motion.button
              onClick={handleReview}
              disabled={!code.trim()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-16 py-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-2xl font-bold rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
            >
              🚀 Review Code
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

