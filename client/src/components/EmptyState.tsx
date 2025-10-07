interface EmptyStateProps {
  message?: string;
  submessage?: string;
}

export function EmptyState({
  message = "No results found",
  submessage = "Try adjusting your filters or search query to broaden your search.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-12 text-center">
      <svg
        className="h-16 w-16 text-muted-foreground"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <h3 className="mt-4 text-lg font-medium text-foreground" data-testid="text-empty-message">
        {message}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground" data-testid="text-empty-submessage">
        {submessage}
      </p>
    </div>
  );
}
