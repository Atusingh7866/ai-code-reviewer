import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const languages = [
  { value: 'javascript', label: 'JavaScript', icon: '⚡' },
  { value: 'python', label: 'Python', icon: '🐍' },
  { value: 'java', label: 'Java', icon: '☕' },
];

const LanguageSelector = ({ language, onLanguageChange }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative"
    >
      <select
        value={language}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="appearance-none bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 pl-12 pr-10 font-mono text-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/50 hover:bg-white/20 transition-all duration-200 min-w-[160px]"
      >
        {languages.map((lang) => (
          <option key={lang.value} value={lang.value}>
            {lang.icon} {lang.label}
          </option>
        ))}
      </select>
      <ChevronDown className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
    </motion.div>
  );
};

export default LanguageSelector;

