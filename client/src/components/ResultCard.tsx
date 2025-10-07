import { Badge } from "./ui/badge";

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
}

const typeLabels: Record<SearchResult["type"], string> = {
  docs: "Documentation",
  code: "Code",
  tickets: "Ticket",
  "user-profile": "User Profile",
  project: "Project",
};

export function ResultCard({ result }: ResultCardProps) {
  return (
    <div className="rounded-lg border border-card-border bg-card p-6 hover-elevate hover:border-ring motion-safe:transition-all">
      <a
        href={result.url}
        className="block group"
        data-testid={`result-${result.id}`}
      >
        <h3 className="text-lg font-semibold text-foreground group-hover:text-ring motion-safe:transition-colors">
          {result.title}
        </h3>
        <p className="mt-1 text-sm text-ring font-mono">{result.url}</p>
        <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
          {result.snippet}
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
      </a>
    </div>
  );
}
