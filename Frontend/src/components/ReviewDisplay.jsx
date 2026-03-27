import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import { motion } from 'framer-motion';
import { Loader2, AlertCircle } from 'lucide-react';

const ReviewDisplay = ({ result, error, loading }) => {
  if (loading) {
    return (
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="flex flex-col items-center justify-center h-full text-gray-400 p-8"
      >
        <Loader2 className="w-12 h-12 mb-4" />
        <span className="text-xl font-medium">Analyzing your code... This may take 30-60 seconds</span>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="h-full bg-gradient-to-b from-red-900/50 to-red-900/20 border-2 border-red-500/50 rounded-3xl p-8 flex flex-col"
      >
        <div className="flex items-center mb-6">
          <AlertCircle className="w-12 h-12 text-red-400 mr-4" />
          <div>
            <h3 className="text-2xl font-bold text-red-200 mb-2">Review Failed</h3>
            <p className="text-red-300">{error}</p>
          </div>
        </div>
        <div className="bg-red-500/20 border border-red-500/50 p-6 rounded-2xl text-sm font-mono text-red-100 mt-auto">
          💡 Tip: Check browser Console + Network tab. Backend should log "AI Review request"
        </div>
      </motion.div>
    );
  }

  if (!result) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-500 bg-gradient-to-b from-black/30 to-black/50 rounded-3xl border border-gray-700 p-12 shadow-2xl">
        <div className="text-6xl mb-8">🚀</div>
        <h3 className="text-3xl font-bold mb-4 text-white">Ready to Review</h3>
        <p className="text-xl opacity-80 mb-8 max-w-md text-center">Paste your code in the editor and click "Review My Code"</p>
        <div className="grid grid-cols-3 gap-4 text-sm opacity-70">
          <div className="text-center p-4 rounded-xl bg-white/5">
            <span className="font-mono text-emerald-400 block mb-1">✓ Syntax Check</span>
            <span>Best Practices</span>
          </div>
          <div className="text-center p-4 rounded-xl bg-white/5">
            <span className="font-mono text-amber-400 block mb-1">⚠️ Error Detection</span>
            <span>Performance</span>
          </div>
          <div className="text-center p-4 rounded-xl bg-white/5">
            <span className="font-mono text-blue-400 block mb-1">⭐ Improvements</span>
            <span>Code Quality</span>
          </div>
        </div>
      </div>
    );
  }

  // VS Code style output panel
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="h-full flex flex-col bg-gradient-to-b from-gray-900/90 to-black/90 border-2 border-gray-700/50 rounded-3xl shadow-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gray-800/50 border-b border-gray-700/50 px-6 py-4 backdrop-blur-sm">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
          <div className="w-3 h-3 bg-red-400 rounded-full"></div>
          <h2 className="text-xl font-bold text-white ml-3 truncate">AI Code Review Output</h2>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-auto">
        <div className="space-y-6">
          {typeof result === 'string' ? (
            <>
              {/* Try Markdown first */}
              <div className="mb-6">
                <Markdown 
                  rehypePlugins={[rehypeHighlight]} 
                  className="prose prose-invert max-w-none prose-headings:font-bold prose-headings:text-white prose-a:text-blue-400 hover:prose-a:text-blue-300 prose-code:bg-gray-800 prose-code:px-2 prose-code:py-1 prose-code:rounded"
                >
                  {result}
                </Markdown>
              </div>
            </>
          ) : (
            /* Raw JSON */
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
              <h4 className="font-mono text-sm text-gray-400 mb-4 uppercase tracking-wider">Raw API Response</h4>
              <pre className="text-xs font-mono overflow-auto max-h-96 text-emerald-400 bg-black/50 p-4 rounded-lg border border-gray-800">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="bg-gray-900/80 border-t border-gray-700/50 px-6 py-3 text-xs text-gray-400 font-mono flex justify-between items-center">
        <span>Review complete • {result?.language || 'Unknown'} • {new Date().toLocaleTimeString()}</span>
        <span className="text-emerald-400 font-semibold">Ready</span>
      </div>
    </motion.div>
  );
};

export default ReviewDisplay;

