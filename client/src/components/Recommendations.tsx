import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface RecommendationsProps {
  suggestions?: string[];
  onPick: (query: string) => void;
}

// Mock team searches - todo: remove mock functionality
const teamSearches = [
  { query: "Kubernetes deployment strategies", user: "Sarah Johnson", time: "2 hours ago" },
  { query: "React performance optimization", user: "Michael Chen", time: "4 hours ago" },
  { query: "PostgreSQL query optimization", user: "Emily Rodriguez", time: "6 hours ago" },
  { query: "AWS Lambda best practices", user: "David Kim", time: "8 hours ago" },
  { query: "Docker multi-stage builds", user: "Jessica Lee", time: "1 day ago" },
];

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
      setRecentQueries(JSON.parse(stored).slice(0, 5));
    }
  }, []);

  const visibleSuggestions = showAll ? suggestions : suggestions.slice(0, 3);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Suggested Searches</CardTitle>
        </CardHeader>
        <CardContent>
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
        </CardContent>
      </Card>

      {recentQueries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Searches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentQueries.map((query, index) => (
                <button
                  key={index}
                  onClick={() => onPick(query)}
                  className="block w-full rounded-md px-4 py-2 text-left text-sm text-muted-foreground hover:text-foreground hover-elevate motion-safe:transition-colors"
                  data-testid={`button-recent-${index}`}
                >
                  <svg className="inline-block mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {query}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Team's Recent Searches</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {teamSearches.map((item, index) => (
              <button
                key={index}
                onClick={() => onPick(item.query)}
                className="block w-full rounded-md px-4 py-3 text-left hover-elevate motion-safe:transition-colors"
                data-testid={`button-team-search-${index}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {item.query}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{item.user}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{item.time}</span>
                    </div>
                  </div>
                  <svg className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
