import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

export interface SearchResult {
  id: string;
  title: string;
  url: string;
  snippet: string;
  type: "docs" | "code" | "tickets" | "user-profile" | "project";
  sources: string[];
  sourceDomain?: string;
}

interface ResultCardProps {
  result: SearchResult;
  onChatClick?: (url: string) => void;
}

const typeLabels: Record<SearchResult["type"], string> = {
  docs: "Documentation",
  code: "Code",
  tickets: "Ticket",
  "user-profile": "User Profile",
  project: "Project",
};

export function ResultCard({ result, onChatClick }: ResultCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="rounded-lg border border-card-border bg-card p-6 hover-elevate hover:border-ring motion-safe:transition-all">
      <div className="block group">
        <a href={result.url} target="_blank" rel="noopener noreferrer">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-ring motion-safe:transition-colors">
            {result.title}
          </h3>
          <p className="mt-1 text-sm text-ring font-mono">{result.url}</p>
        </a>
        <p className={`mt-3 text-sm text-muted-foreground ${isExpanded ? 'line-clamp-none' : 'line-clamp-2'}`}>
          {result.snippet}
          {isExpanded && " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Additional context and details about this documentation entry are shown here when expanded."}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badge variant="secondary" data-testid={`badge-type-${result.type}`}>
            {typeLabels[result.type]}
          </Badge>
          {result.sourceDomain && (
            <Badge variant="outline" data-testid="badge-source">
              {result.sourceDomain}
            </Badge>
          )}
          {result.sources.length > 1 && (
            <span className="text-xs text-muted-foreground">
              Also in {result.sources.slice(1).join(", ")}
            </span>
          )}
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            data-testid={`button-preview-${result.id}`}
          >
            <svg className="mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {isExpanded ? "Hide Preview" : "Preview"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onChatClick?.(result.url)}
            data-testid={`button-chat-${result.id}`}
          >
            <svg className="mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            Chat with doc
          </Button>
        </div>
      </div>
    </div>
  );
}
