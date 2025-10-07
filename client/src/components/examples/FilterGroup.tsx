import { useState } from "react";
import { FilterGroup as FilterGroupComponent } from "../FilterGroup";

export default function FilterGroup() {
  const [value, setValue] = useState("all");

  return (
    <div className="p-8 max-w-xs">
      <FilterGroupComponent
        title="Content Type"
        value={value}
        onChange={setValue}
        options={[
          { value: "all", label: "All Types", count: 125 },
          { value: "docs", label: "Documentation", count: 45 },
          { value: "code", label: "Code", count: 32 },
          { value: "tickets", label: "Tickets", count: 28 },
          { value: "user-profile", label: "User Profile", count: 12 },
          { value: "project", label: "Project", count: 8 },
        ]}
      />
    </div>
  );
}
