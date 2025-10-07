import { useState, useEffect } from "react";
import { Button } from "./ui/button";

interface RecommendationsProps {
  suggestions?: string[];
  onPick: (query: string) => void;
}

export function Recommendations({
  suggestions = [
    "API authentication best practices",
    "Setting up React development environment",
    "Database connection pooling",
    "JWT token refresh implementation",
  ],
  onPick,
}: RecommendationsProps) {
  const [showAll, setShowAll] = useState(false);
  const [recentQueries, setRecentQueries] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("recentSearches");
    if (stored) {
      setRecentQueries(JSON.parse(stored).slice(0, 3));
    }
  }, []);

  const visibleSuggestions = showAll ? suggestions : suggestions.slice(0, 3);

  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-4 text-lg font-semibold">Suggested Searches</h3>
        <div className="flex flex-wrap gap-2">
          {visibleSuggestions.map((suggestion, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={() => onPick(suggestion)}
              className="hover-elevate"
              data-testid={`button-suggestion-${index}`}
            >
              {suggestion}
            </Button>
          ))}
          {suggestions.length > 3 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAll(!showAll)}
              data-testid="button-toggle-suggestions"
            >
              {showAll ? "Show less" : `Show ${suggestions.length - 3} more`}
            </Button>
          )}
        </div>
      </div>

      {recentQueries.length > 0 && (
        <div>
          <h3 className="mb-4 text-lg font-semibold">Recent Searches</h3>
          <div className="space-y-2">
            {recentQueries.map((query, index) => (
              <button
                key={index}
                onClick={() => onPick(query)}
                className="block w-full rounded-md px-4 py-2 text-left text-sm text-muted-foreground hover:text-foreground hover-elevate motion-safe:transition-colors"
                data-testid={`button-recent-${index}`}
              >
                {query}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
