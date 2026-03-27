import Editor from "react-simple-code-editor";
import prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import { useEffect, useState } from 'react';

const CodeEditor = ({ code, onCodeChange, language = 'javascript' }) => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('prismjs/components/prism-python');
      import('prismjs/components/prism-java');
    }
  }, []);

  const highlight = (input, lang) => {
    if (lang === 'python') {
      return prism.highlight(input, prism.languages.python || prism.languages.js, 'python');
    } else if (lang === 'java') {
      return prism.highlight(input, prism.languages.java || prism.languages.js, 'java');
    }
    return prism.highlight(input, prism.languages.javascript, 'javascript');
  };

  return (
    <div className="h-full flex flex-col">
      <div className="bg-black/80 border-b border-white/10 p-4 rounded-t-xl">
        <span className="text-sm font-mono text-gray-400">code editor</span>
      </div>
      <Editor
        value={code}
        onValueChange={onCodeChange}
        highlight={(code) => highlight(code, language)}
        padding={15}
        style={{
          fontFamily: '"Fira Code", "Fira Mono", monospace',
          fontSize: 16,
          minHeight: '400px',
          backgroundColor: '#0d1117',
          color: 'white',
          border: '1px solid #30363d',
          borderTop: 'none',
          borderRadius: '0 0 0.5rem 0.5rem',
          lineHeight: 1.6,
          overflow: 'auto',
        }}
        className="flex-1"
      />
    </div>
  );
};

export default CodeEditor;

