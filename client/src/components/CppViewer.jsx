import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from './ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { getAlgorithmInfo } from '../algorithms/index.js';

// C++ implementation of the selected algorithm in a styled monospace block,
// with a copy-to-clipboard button. No syntax-highlighter dependency.
export default function CppViewer({ algorithmKey }) {
  const info = getAlgorithmInfo(algorithmKey);
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  if (!info) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(info.cppSource);
    } catch {
      // Fallback for environments without the async clipboard API.
      const ta = document.createElement('textarea');
      ta.value = info.cppSource;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 1600);
  };

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>C++ Implementation</CardTitle>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          aria-label={copied ? 'Copied to clipboard' : 'Copy C++ code'}
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-500" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </CardHeader>
      <CardContent>
        <pre className="max-h-96 overflow-auto rounded-lg border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground">
          <code>{info.cppSource}</code>
        </pre>
      </CardContent>
    </Card>
  );
}
