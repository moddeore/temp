import type { ReactNode } from 'react';

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const tokenRegex =
    /(\[[^\]]+\]\((?:https?:\/\/|mailto:|\/)[^)\s]+\)|\*\*[^*]+\*\*|`[^`]+`|_[^_]+_)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    const key = `${keyPrefix}_${idx}`;
    if (!part) return null;

    if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (match) {
        const [, label, href] = match;
        const isExternal = href.startsWith('http://') || href.startsWith('https://');
        return (
          <a
            key={key}
            href={href}
            target={isExternal || href.endsWith('.pdf') ? '_blank' : undefined}
            rel={isExternal || href.endsWith('.pdf') ? 'noopener noreferrer' : undefined}
            className="text-primary underline decoration-primary/40 underline-offset-2 hover:text-sky-200 transition-colors"
          >
            {label}
          </a>
        );
      }
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={key} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={key}
          className="px-1.5 py-0.5 rounded bg-white/10 text-sky-200 font-mono text-[11px] border border-white/10"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith('_') && part.endsWith('_') && part.length > 2) {
      return (
        <em key={key} className="italic text-gray-300">
          {part.slice(1, -1)}
        </em>
      );
    }

    return <span key={key}>{part}</span>;
  });
}

export function McpMessageText({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keySuffix: number) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`ul_${keySuffix}`} className="space-y-1.5 pl-4 list-disc marker:text-primary/70">
        {listItems.map((item, idx) => (
          <li key={`li_${keySuffix}_${idx}`} className="leading-relaxed">
            {renderInline(item, `li_${keySuffix}_${idx}`)}
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (!line) {
      flushList(index);
      return;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      listItems.push(line.slice(2));
      return;
    }

    flushList(index);

    if (line.startsWith('### ')) {
      blocks.push(
        <h4
          key={`h4_${index}`}
          className="text-sm font-semibold text-white pt-1 flex items-center gap-1.5"
        >
          {renderInline(line.slice(4), `h4_${index}`)}
        </h4>
      );
      return;
    }

    if (line.startsWith('## ')) {
      blocks.push(
        <h3 key={`h3_${index}`} className="text-[15px] font-semibold text-white pt-1">
          {renderInline(line.slice(3), `h3_${index}`)}
        </h3>
      );
      return;
    }

    blocks.push(
      <p key={`p_${index}`} className="leading-relaxed">
        {renderInline(line, `p_${index}`)}
      </p>
    );
  });

  flushList(lines.length);

  return <div className="space-y-2 text-[13px] text-gray-200 break-words">{blocks}</div>;
}
