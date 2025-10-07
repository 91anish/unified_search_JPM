import { ResultCard as ResultCardComponent } from "../ResultCard";

export default function ResultCard() {
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <ResultCardComponent
        result={{
          id: "1",
          title: "Getting Started with React Authentication",
          url: "https://confluence.jpmorgan.com/docs/react-auth",
          snippet: "Learn how to implement secure authentication in your React applications using JWT tokens and OAuth 2.0. This guide covers best practices for storing tokens, handling refresh logic, and managing user sessions.",
          type: "docs",
          sources: ["confluence", "engineers-channel"],
          sourceDomain: "confluence",
        }}
        onChatClick={(url) => console.log("Chat with doc:", url)}
      />
    </div>
  );
}
