import { useState } from "react";
import { ModeSelector as ModeSelectorComponent, SearchMode } from "../ModeSelector";

export default function ModeSelector() {
  const [mode, setMode] = useState<SearchMode>("semantic");

  return (
    <div className="p-8">
      <ModeSelectorComponent mode={mode} onChange={setMode} />
    </div>
  );
}
