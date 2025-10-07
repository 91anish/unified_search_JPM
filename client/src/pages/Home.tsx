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

// Mock data - fully functional for demo
const allMockResults: SearchResult[] = [
  {
    id: "1",
    title: "React Authentication Best Practices",
    url: "https://confluence.jpmorgan.com/docs/react-auth",
    snippet: "Comprehensive guide on implementing secure authentication in React applications using JWT tokens, OAuth 2.0, and session management best practices.",
    fullContent: "This guide covers token storage strategies, refresh token rotation, and secure cookie handling. Includes examples for both SPA and SSR applications.",
    type: "docs",
    sources: ["confluence", "engineers-channel"],
    sourceDomain: "confluence",
    visitorCount: 1247,
  },
  {
    id: "2",
    title: "Database Connection Pooling Implementation",
    url: "https://github.jpmorgan.com/examples/db-pooling",
    snippet: "Example code demonstrating efficient database connection pooling patterns for Node.js applications with PostgreSQL and MySQL support.",
    fullContent: "Production-ready implementation with error handling, connection lifecycle management, and monitoring hooks. Supports both PostgreSQL and MySQL drivers.",
    type: "code",
    sources: ["engineers-channel"],
    sourceDomain: "engineers-channel",
    visitorCount: 856,
  },
  {
    id: "3",
    title: "API Rate Limiting Configuration",
    url: "https://stackoverflow.jpmorgan.com/questions/12345",
    snippet: "How to configure and implement API rate limiting using Redis for distributed systems. Includes examples for Express.js and Spring Boot.",
    fullContent: "Detailed walkthrough of sliding window and token bucket algorithms. Includes Redis Lua scripts for atomic operations and cluster configuration.",
    type: "docs",
    sources: ["stackoverflow"],
    sourceDomain: "stackoverflow",
    visitorCount: 2103,
  },
  {
    id: "4",
    title: "PROJ-2024-1234: Microservices Migration",
    url: "https://jira.jpmorgan.com/browse/PROJ-1234",
    snippet: "Project documentation for migrating monolithic application to microservices architecture. Timeline, resources, and technical approach outlined.",
    fullContent: "Phase 1: Service decomposition. Phase 2: Data migration. Phase 3: Traffic routing. Includes risk assessment and rollback procedures.",
    type: "project",
    sources: ["similar-resolved-tickets"],
    sourceDomain: "similar-resolved-tickets",
    visitorCount: 432,
  },
  {
    id: "5",
    title: "John Smith - Senior Software Engineer",
    url: "https://people.jpmorgan.com/john.smith",
    snippet: "Expert in cloud architecture and distributed systems. 10+ years experience with AWS, Kubernetes, and microservices design patterns.",
    fullContent: "Specializes in system design, performance optimization, and team leadership. Available for architecture reviews and technical consultation.",
    type: "user-profile",
    sources: ["ai-summary"],
    sourceDomain: "ai-summary",
    visitorCount: 189,
  },
  {
    id: "6",
    title: "GraphQL API Implementation Guide",
    url: "https://confluence.jpmorgan.com/docs/graphql-guide",
    snippet: "Step-by-step guide to building GraphQL APIs with Apollo Server. Covers schema design, resolvers, and data fetching optimization.",
    fullContent: "Learn about N+1 query problems, DataLoader patterns, and subscription implementations. Includes performance benchmarks and caching strategies.",
    type: "docs",
    sources: ["confluence"],
    sourceDomain: "confluence",
    visitorCount: 967,
  },
  {
    id: "7",
    title: "Docker Multi-Stage Build Examples",
    url: "https://github.jpmorgan.com/examples/docker-builds",
    snippet: "Collection of Docker multi-stage build configurations for various tech stacks. Optimized for production deployments.",
    fullContent: "Includes examples for Node.js, Python, Java, and Go applications. Shows how to minimize image size while maintaining security.",
    type: "code",
    sources: ["engineers-channel"],
    sourceDomain: "engineers-channel",
    visitorCount: 1534,
  },
  {
    id: "8",
    title: "Kubernetes Deployment Strategies",
    url: "https://stackoverflow.jpmorgan.com/questions/67890",
    snippet: "Comparison of blue-green, canary, and rolling deployment strategies in Kubernetes. Includes Helm chart examples.",
    fullContent: "Detailed analysis of each strategy with pros, cons, and use cases. Shows integration with service mesh for traffic splitting.",
    type: "docs",
    sources: ["stackoverflow", "confluence"],
    sourceDomain: "stackoverflow",
    visitorCount: 1821,
  },
  {
    id: "9",
    title: "TICKET-5678: Memory Leak Investigation",
    url: "https://jira.jpmorgan.com/browse/TICKET-5678",
    snippet: "Root cause analysis and resolution of Node.js memory leak in production. Includes heap dump analysis and fixes.",
    fullContent: "Issue was caused by event listener accumulation. Solution involved proper cleanup in component lifecycle and WeakMap usage.",
    type: "tickets",
    sources: ["similar-resolved-tickets"],
    sourceDomain: "similar-resolved-tickets",
    visitorCount: 673,
  },
  {
    id: "10",
    title: "Sarah Johnson - DevOps Lead",
    url: "https://people.jpmorgan.com/sarah.johnson",
    snippet: "Infrastructure automation specialist with expertise in CI/CD pipelines, infrastructure as code, and cloud platforms.",
    fullContent: "Leads DevOps transformation initiatives. Expert in Jenkins, GitLab CI, Terraform, and AWS/Azure cloud services.",
    type: "user-profile",
    sources: ["ai-summary"],
    sourceDomain: "ai-summary",
    visitorCount: 298,
  },
  {
    id: "11",
    title: "React Performance Optimization Techniques",
    url: "https://confluence.jpmorgan.com/docs/react-perf",
    snippet: "Advanced React performance optimization strategies including memoization, code splitting, and lazy loading.",
    fullContent: "Covers React.memo, useMemo, useCallback best practices. Includes bundle analysis tools and performance profiling techniques.",
    type: "docs",
    sources: ["confluence", "ai-summary"],
    sourceDomain: "confluence",
    visitorCount: 2456,
  },
  {
    id: "12",
    title: "TypeScript Utility Types Library",
    url: "https://github.jpmorgan.com/examples/ts-utils",
    snippet: "Comprehensive collection of TypeScript utility types and helper functions for enterprise applications.",
    fullContent: "Type-safe utilities for API responses, form handling, and state management. Fully tested and documented.",
    type: "code",
    sources: ["engineers-channel", "ai-summary"],
    sourceDomain: "engineers-channel",
    visitorCount: 1092,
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

  // Auto-set mode based on query length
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

    // Functional filtering with stub data
    setTimeout(() => {
      let filtered = [...allMockResults];
      
      // Filter by content type
      if (contentType !== "all") {
        filtered = filtered.filter((r) => r.type === contentType);
      }
      
      // Filter by source
      if (source !== "all") {
        filtered = filtered.filter((r) => r.sourceDomain === source);
      }
      
      // Filter by date range (simulated based on visitor count as proxy)
      if (dateRange !== "all") {
        const thresholds: Record<string, number> = {
          "24h": 2000,
          "7d": 1500,
          "30d": 1000,
          "90d": 500,
          "1y": 200,
        };
        const threshold = thresholds[dateRange] || 0;
        filtered = filtered.filter((r) => r.visitorCount >= threshold);
      }
      
      setResults(filtered);
      setIsLoading(false);
    }, 400);
  };

  const handleChatWithDoc = (url: string) => {
    setChatInitialLink(url);
    setChatOpen(true);
  };

  // Calculate counts for filters
  const getFilteredCount = (filterType: string, filterValue: string) => {
    let filtered = [...allMockResults];
    
    // Apply other active filters
    if (filterType !== "type" && contentType !== "all") {
      filtered = filtered.filter((r) => r.type === contentType);
    }
    if (filterType !== "source" && source !== "all") {
      filtered = filtered.filter((r) => r.sourceDomain === source);
    }
    if (filterType !== "dateRange" && dateRange !== "all") {
      const thresholds: Record<string, number> = {
        "24h": 2000, "7d": 1500, "30d": 1000, "90d": 500, "1y": 200,
      };
      const threshold = thresholds[dateRange] || 0;
      filtered = filtered.filter((r) => r.visitorCount >= threshold);
    }
    
    // Apply this filter
    if (filterType === "type" && filterValue !== "all") {
      filtered = filtered.filter((r) => r.type === filterValue);
    } else if (filterType === "source" && filterValue !== "all") {
      filtered = filtered.filter((r) => r.sourceDomain === filterValue);
    } else if (filterType === "dateRange" && filterValue !== "all") {
      const thresholds: Record<string, number> = {
        "24h": 2000, "7d": 1500, "30d": 1000, "90d": 500, "1y": 200,
      };
      const threshold = thresholds[filterValue] || 0;
      filtered = filtered.filter((r) => r.visitorCount >= threshold);
    }
    
    return filtered.length;
  };

  const typeOptions = [
    { value: "all", label: "All Types", count: getFilteredCount("type", "all") },
    { value: "docs", label: "Documentation", count: getFilteredCount("type", "docs") },
    { value: "code", label: "Code", count: getFilteredCount("type", "code") },
    { value: "tickets", label: "Tickets", count: getFilteredCount("type", "tickets") },
    { value: "user-profile", label: "User Profile", count: getFilteredCount("type", "user-profile") },
    { value: "project", label: "Project", count: getFilteredCount("type", "project") },
  ];

  const sourceOptions = [
    { value: "all", label: "All Sources", count: getFilteredCount("source", "all") },
    { value: "engineers-channel", label: "Engineer's Channel", count: getFilteredCount("source", "engineers-channel") },
    { value: "confluence", label: "Confluence", count: getFilteredCount("source", "confluence") },
    { value: "stackoverflow", label: "Stack Overflow", count: getFilteredCount("source", "stackoverflow") },
    { value: "similar-resolved-tickets", label: "Similar Resolved Tickets", count: getFilteredCount("source", "similar-resolved-tickets") },
    { value: "ai-summary", label: "AI Summary", count: getFilteredCount("source", "ai-summary") },
  ];

  const dateRangeOptions = [
    { value: "all", label: "All Time", count: getFilteredCount("dateRange", "all") },
    { value: "24h", label: "Last 24 hours", count: getFilteredCount("dateRange", "24h") },
    { value: "7d", label: "Last 7 days", count: getFilteredCount("dateRange", "7d") },
    { value: "30d", label: "Last 30 days", count: getFilteredCount("dateRange", "30d") },
    { value: "90d", label: "Last 90 days", count: getFilteredCount("dateRange", "90d") },
    { value: "1y", label: "Last year", count: getFilteredCount("dateRange", "1y") },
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
