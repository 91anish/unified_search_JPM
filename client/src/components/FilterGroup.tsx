interface FilterOption {
  value: string;
  label: string;
  count?: number;
  disabled?: boolean;
}

interface FilterGroupProps {
  title: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
}

export function FilterGroup({
  title,
  options,
  value,
  onChange,
}: FilterGroupProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </h3>
      <div role="radiogroup" aria-label={title} className="space-y-2">
        {options.map((option) => (
          <button
            key={option.value}
            role="radio"
            type="button"
            aria-checked={value === option.value}
            disabled={option.disabled}
            onClick={() => !option.disabled && onChange(option.value)}
            className={`
              w-full flex items-center justify-between rounded-md px-3 py-2 text-sm text-left motion-safe:transition-all
              ${
                value === option.value
                  ? "bg-muted border-l-2 border-primary font-medium"
                  : "hover-elevate"
              }
              ${option.disabled ? "opacity-40 cursor-not-allowed" : ""}
            `}
            data-testid={`filter-${title.toLowerCase().replace(/\s+/g, "-")}-${option.value}`}
          >
            <span>{option.label}</span>
            {option.count !== undefined && (
              <span className="text-xs text-muted-foreground">
                {option.count}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
