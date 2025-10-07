interface SourceTabsProps {
  sources: Array<{ value: string; label: string; count: number }>;
  activeSource: string;
  onSourceChange: (source: string) => void;
}

export function SourceTabs({ sources, activeSource, onSourceChange }: SourceTabsProps) {
  return (
    <div className="border-b border-border">
      <nav className="flex gap-1 -mb-px" role="tablist" aria-label="Source tabs">
        {sources.map((source) => (
          <button
            key={source.value}
            role="tab"
            aria-selected={activeSource === source.value}
            onClick={() => onSourceChange(source.value)}
            className={`
              px-4 py-3 text-sm font-medium border-b-2 motion-safe:transition-all
              ${
                activeSource === source.value
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
              }
            `}
            data-testid={`tab-source-${source.value}`}
          >
            {source.label}
            <span className="ml-2 text-xs bg-muted px-2 py-0.5 rounded-full">
              {source.count}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}
