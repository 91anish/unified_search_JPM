import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { ModeSelector, SearchMode } from "@/components/ModeSelector";
import { FilterGroup } from "@/components/FilterGroup";
import { ResultCard, SearchResult } from "@/components/ResultCard";
import { EmptyState } from "@/components/EmptyState";
import { Recommendations } from "@/components/Recommendations";
import { ChatDialog } from "@/components/ChatDialog";
import { SourceTabs } from "@/components/SourceTabs";
import { Button } from "@/components/ui/button";

// Mock data - todo: remove mock functionality
const mockResults: SearchResult[] = [
  {
    id: "1",
    title: "React Authentication Best Practices",
    url: "https://confluence.jpmorgan.com/docs/react-auth",
    snippet: "Comprehensive guide on implementing secure authentication in React applications using JWT tokens, OAuth 2.0, and session management best practices.",
    type: "docs",
    sources: ["confluence", "engineers-channel"],
    sourceDomain: "confluence",
  },
  {
    id: "2",
    title: "Database Connection Pooling Implementation",
    url: "https://github.jpmorgan.com/examples/db-pooling",
    snippet: "Example code demonstrating efficient database connection pooling patterns for Node.js applications with PostgreSQL and MySQL support.",
    type: "code",
    sources: ["engineers-channel"],
    sourceDomain: "engineers-channel",
  },
  {
    id: "3",
    title: "API Rate Limiting Configuration",
    url: "https://stackoverflow.jpmorgan.com/questions/12345",
    snippet: "How to configure and implement API rate limiting using Redis for distributed systems. Includes examples for Express.js and Spring Boot.",
    type: "docs",
    sources: ["stackoverflow"],
    sourceDomain: "stackoverflow",
  },
  {
    id: "4",
    title: "PROJ-2024-1234: Microservices Migration",
    url: "https://jira.jpmorgan.com/browse/PROJ-1234",
    snippet: "Project documentation for migrating monolithic application to microservices architecture. Timeline, resources, and technical approach outlined.",
    type: "project",
    sources: ["similar-resolved-tickets"],
    sourceDomain: "similar-resolved-tickets",
  },
  {
    id: "5",
    title: "John Smith - Senior Software Engineer",
    url: "https://people.jpmorgan.com/john.smith",
    snippet: "Expert in cloud architecture and distributed systems. 10+ years experience with AWS, Kubernetes, and microservices design patterns.",
    type: "user-profile",
    sources: ["ai-summary"],
    sourceDomain: "ai-summary",
  },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<SearchMode>("semantic");
  const [userSetMode, setUserSetMode] = useState(false);
  const [contentType, setContentType] = useState("all");
  const [source, setSource] = useState("all");
  const [dateRange, setDateRange] = useState("all");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInitialLink, setChatInitialLink] = useState<string | undefined>();

  useEffect(() => {
    if (!userSetMode && query.trim()) {
      const wordCount = query.trim().split(/\s+/).length;
      setMode(wordCount > 2 ? "semantic" : "lexical");
    }
  }, [query, userSetMode]);

  const handleModeChange = (newMode: SearchMode) => {
    setMode(newMode);
    setUserSetMode(true);
  };

  const handleSearch = (searchQuery: string) => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    
    // Save to recent searches
    const recent = JSON.parse(localStorage.getItem("recentSearches") || "[]");
    const updated = [trimmed, ...recent.filter((q: string) => q !== trimmed)].slice(0, 10);
    localStorage.setItem("recentSearches", JSON.stringify(updated));

    // Mock search - todo: remove mock functionality
    setTimeout(() => {
      let filtered = mockResults;
      
      if (contentType !== "all") {
        filtered = filtered.filter((r) => r.type === contentType);
      }
      
      if (source !== "all") {
        filtered = filtered.filter((r) => r.sourceDomain === source);
      }
      
      setResults(filtered);
      setIsLoading(false);
    }, 500);
  };

  const handleChatWithDoc = (url: string) => {
    setChatInitialLink(url);
    setChatOpen(true);
  };

  const typeOptions = [
    { value: "all", label: "All Types", count: mockResults.length },
    { value: "docs", label: "Documentation", count: mockResults.filter(r => r.type === "docs").length },
    { value: "code", label: "Code", count: mockResults.filter(r => r.type === "code").length },
    { value: "tickets", label: "Tickets", count: mockResults.filter(r => r.type === "tickets").length },
    { value: "user-profile", label: "User Profile", count: mockResults.filter(r => r.type === "user-profile").length },
    { value: "project", label: "Project", count: mockResults.filter(r => r.type === "project").length },
  ];

  const sourceOptions = [
    { value: "all", label: "All Sources", count: mockResults.length },
    { value: "engineers-channel", label: "Engineer's Channel", count: mockResults.filter(r => r.sourceDomain === "engineers-channel").length },
    { value: "confluence", label: "Confluence", count: mockResults.filter(r => r.sourceDomain === "confluence").length },
    { value: "stackoverflow", label: "Stack Overflow", count: mockResults.filter(r => r.sourceDomain === "stackoverflow").length },
    { value: "similar-resolved-tickets", label: "Similar Resolved Tickets", count: mockResults.filter(r => r.sourceDomain === "similar-resolved-tickets").length },
    { value: "ai-summary", label: "AI Summary", count: mockResults.filter(r => r.sourceDomain === "ai-summary").length },
  ];

  const dateRangeOptions = [
    { value: "all", label: "All Time", count: mockResults.length },
    { value: "24h", label: "Last 24 hours", count: 2 },
    { value: "7d", label: "Last 7 days", count: 5 },
    { value: "30d", label: "Last 30 days", count: 8 },
    { value: "90d", label: "Last 90 days", count: 12 },
    { value: "1y", label: "Last year", count: 15 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex flex-col items-center gap-6">
          <div className="w-full max-w-3xl">
            <SearchBar
              value={query}
              onChange={setQuery}
              onSubmit={handleSearch}
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <ModeSelector mode={mode} onChange={handleModeChange} />
            <Button
              variant="outline"
              onClick={() => {
                setChatInitialLink(undefined);
                setChatOpen(true);
              }}
              data-testid="button-open-chat"
            >
              <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              Chat with Docs
            </Button>
          </div>
        </div>

        {!query.trim() ? (
          <div className="mx-auto max-w-3xl">
            <Recommendations onPick={(q) => {
              setQuery(q);
              handleSearch(q);
            }} />
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-[280px_1fr]">
            <aside className="space-y-6 md:sticky md:top-24 md:self-start">
              <FilterGroup
                title="Content Type"
                options={typeOptions.map(opt => ({
                  ...opt,
                  disabled: opt.count === 0 && opt.value !== "all"
                }))}
                value={contentType}
                onChange={setContentType}
              />
              <FilterGroup
                title="Date Range"
                options={dateRangeOptions.map(opt => ({
                  ...opt,
                  disabled: opt.count === 0 && opt.value !== "all"
                }))}
                value={dateRange}
                onChange={setDateRange}
              />
            </aside>

            <section className="space-y-6">
              <SourceTabs
                sources={sourceOptions}
                activeSource={source}
                onSourceChange={setSource}
              />

              {isLoading ? (
                <div className="flex items-center justify-center py-12" aria-live="polite">
                  <p className="text-sm text-muted-foreground">Loading results...</p>
                </div>
              ) : results.length > 0 ? (
                <div className="space-y-4">
                  {results.map((result) => (
                    <ResultCard
                      key={result.id}
                      result={result}
                      onChatClick={handleChatWithDoc}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  message="0 results found"
                  submessage="Try adjusting your filters to broaden your search."
                />
              )}
            </section>
          </div>
        )}
      </main>

      <ChatDialog
        open={chatOpen}
        onOpenChange={setChatOpen}
        initialLink={chatInitialLink}
      />
    </div>
  );
}
