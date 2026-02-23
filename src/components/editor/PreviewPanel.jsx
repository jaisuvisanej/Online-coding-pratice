import { useRef, useEffect, useImperativeHandle, forwardRef } from 'react';
import './PreviewPanel.css';

const PreviewPanel = forwardRef(function PreviewPanel({ code }, ref) {
  const iframeRef = useRef(null);

  const run = (content) => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    doc.open();
    doc.write(content || '');
    doc.close();
  };

  useImperativeHandle(ref, () => ({
    run,
    getDocument: () => {
      const iframe = iframeRef.current;
      return iframe?.contentDocument || iframe?.contentWindow?.document;
    },
  }));

  // Auto-run when code changes
  useEffect(() => {
    const timer = setTimeout(() => run(code), 400);
    return () => clearTimeout(timer);
  }, [code]);

  return (
    <div className="preview-panel">
      <div className="preview-header">
        <div className="preview-header-dot" />
        <span className="preview-label">Live Preview</span>
      </div>
      <iframe
        ref={iframeRef}
        className="preview-iframe"
        title="Code Preview"
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
});

export default PreviewPanel;
