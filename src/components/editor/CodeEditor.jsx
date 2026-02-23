import { useRef, useState } from 'react';
import './CodeEditor.css';

const PLACEHOLDER = '<!-- Write your code here -->';

export default function CodeEditor({ code, onChange, category = 'HTML', readOnly = false }) {
  const textareaRef = useRef(null);
  const [lineCount, setLineCount] = useState(code ? code.split('\n').length : 1);

  const handleChange = (e) => {
    const val = e.target.value;
    setLineCount(val.split('\n').length);
    onChange(val);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const ta = textareaRef.current;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const newVal = code.substring(0, start) + '  ' + code.substring(end);
      onChange(newVal);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      });
    }
  };

  const langLabel = category === 'HTML' ? 'HTML' : category === 'CSS' ? 'CSS' : 'JavaScript';

  return (
    <div className="code-editor">
      {/* Header */}
      <div className="editor-header">
        <div className="editor-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <span className={`editor-lang editor-lang-${category.toLowerCase()}`}>{langLabel}</span>
        <span className="editor-lines">{lineCount} lines</span>
      </div>

      {/* Editor body */}
      <div className="editor-body">
        {/* Line numbers */}
        <div className="editor-gutter" aria-hidden="true">
          {Array.from({ length: lineCount }, (_, i) => (
            <span key={i} className="gutter-line">{i + 1}</span>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          className="editor-textarea"
          value={code}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          readOnly={readOnly}
          placeholder={PLACEHOLDER}
          aria-label="Code editor"
        />
      </div>
    </div>
  );
}
