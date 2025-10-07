import { useState } from "react";
import { SearchBar as SearchBarComponent } from "../SearchBar";

export default function SearchBar() {
  const [value, setValue] = useState("");

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <SearchBarComponent
        value={value}
        onChange={setValue}
        onSubmit={(q) => console.log("Search:", q)}
      />
    </div>
  );
}
