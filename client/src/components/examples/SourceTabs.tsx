import { useState } from "react";
import { SourceTabs as SourceTabsComponent } from "../SourceTabs";

export default function SourceTabs() {
  const [activeSource, setActiveSource] = useState("all");

  return (
    <div className="p-8">
      <SourceTabsComponent
        sources={[
          { value: "all", label: "All Sources", count: 125 },
          { value: "engineers-channel", label: "Engineer's Channel", count: 45 },
          { value: "confluence", label: "Confluence", count: 32 },
          { value: "stackoverflow", label: "Stack Overflow", count: 28 },
          { value: "similar-resolved-tickets", label: "Similar Resolved Tickets", count: 12 },
          { value: "ai-summary", label: "AI Summary", count: 8 },
        ]}
        activeSource={activeSource}
        onSourceChange={setActiveSource}
      />
    </div>
  );
}
