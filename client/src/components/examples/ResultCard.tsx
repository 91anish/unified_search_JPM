import { ResultCard as ResultCardComponent } from "../ResultCard";

export default function ResultCard() {
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-4">
      <ResultCardComponent
        result={{
          id: "1",
          title: "Getting Started with React Authentication",
          url: "https://confluence.jpmorgan.com/docs/react-auth",
          snippet: "Learn how to implement secure authentication in your React applications using JWT tokens and OAuth 2.0. This guide covers best practices for storing tokens, handling refresh logic, and managing user sessions.",
          fullContent: "This comprehensive guide walks through the entire authentication flow, from initial login to token refresh. Includes code examples for both client and server implementations.",
          type: "docs",
          sources: ["confluence", "engineers-channel"],
          sourceDomain: "confluence",
          visitorCount: 1247,
        }}
        onChatClick={(url) => console.log("Chat with doc:", url)}
      />
      <ResultCardComponent
        result={{
          id: "2",
          title: "Database Connection Pooling Implementation",
          url: "https://github.jpmorgan.com/examples/db-pooling",
          snippet: "Example code demonstrating efficient database connection pooling patterns for Node.js applications with PostgreSQL and MySQL support.",
          fullContent: "Production-ready implementation with error handling, connection lifecycle management, and monitoring hooks.",
          type: "code",
          sources: ["engineers-channel"],
          sourceDomain: "engineers-channel",
          visitorCount: 856,
        }}
        onChatClick={(url) => console.log("Chat with doc:", url)}
      />
    </div>
  );
}
