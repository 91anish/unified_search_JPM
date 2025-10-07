export type SearchMode = "lexical" | "semantic" | "hybrid";

interface ModeSelectorProps {
  mode: SearchMode;
  onChange: (mode: SearchMode) => void;
}

export function ModeSelector({ mode, onChange }: ModeSelectorProps) {
  const modes: { value: SearchMode; label: string }[] = [
    { value: "lexical", label: "Keyword" },
    { value: "semantic", label: "Semantic" },
    { value: "hybrid", label: "Hybrid" },
  ];

  return (
    <div
      role="radiogroup"
      aria-label="Search mode"
      className="inline-flex h-10 items-center rounded-lg bg-muted p-1"
    >
      {modes.map((modeOption) => (
        <button
          key={modeOption.value}
          role="radio"
          type="button"
          aria-checked={mode === modeOption.value}
          onClick={() => onChange(modeOption.value)}
          className={`
            flex-1 rounded-md px-4 py-1.5 text-sm font-medium motion-safe:transition-all
            ${
              mode === modeOption.value
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover-elevate"
            }
          `}
          data-testid={`button-mode-${modeOption.value}`}
        >
          {modeOption.label}
        </button>
      ))}
    </div>
  );
}
