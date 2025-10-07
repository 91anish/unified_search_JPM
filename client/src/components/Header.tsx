import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="border-b bg-primary/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <svg
                className="h-8 w-8 text-primary-foreground"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 18.5c-3.86-.96-6.5-4.74-6.5-8.5V8.3l6.5-3.25 6.5 3.25V12c0 3.76-2.64 7.54-6.5 8.5z" />
              </svg>
              <span className="text-lg font-semibold text-primary-foreground">
                Developer Portal
              </span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a
                href="#"
                className="text-sm text-primary-foreground/70 hover:text-primary-foreground motion-safe:transition-colors"
                data-testid="link-insights"
              >
                Insights
              </a>
              <a
                href="#"
                className="text-sm text-primary-foreground/70 hover:text-primary-foreground motion-safe:transition-colors"
                data-testid="link-configuration"
              >
                Configuration
              </a>
              <a
                href="#"
                className="text-sm font-medium text-primary-foreground border-b-2 border-primary-foreground pb-[1.875rem] -mb-[1px]"
                data-testid="link-documentation"
              >
                Documentation
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
