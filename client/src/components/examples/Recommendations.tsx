import { Recommendations as RecommendationsComponent } from "../Recommendations";

export default function Recommendations() {
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <RecommendationsComponent
        onPick={(q) => console.log("Picked:", q)}
      />
    </div>
  );
}
