import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialLink?: string;
}

// Demo responses for chat
const demoResponses = [
  "Based on the documentation, here's how you can implement JWT authentication: First, install the required packages (jsonwebtoken and bcrypt). Then, create a middleware function to verify tokens. Make sure to store your secret key securely in environment variables.",
  "The code example shows a connection pooling pattern using pg-pool. You'll want to set max connections to 20 for production workloads. Don't forget to handle connection errors gracefully with try-catch blocks.",
  "According to the ticket resolution, this issue was caused by a race condition in the async handler. The fix involved adding proper locking mechanisms using Redis. You can find the implementation in the attached PR.",
  "This approach uses a sliding window rate limiter with Redis. Key points: 1) Store timestamps in a sorted set, 2) Remove old entries before checking, 3) Use MULTI/EXEC for atomicity. Performance is O(log N) for each request.",
  "The migration strategy involves: 1) Strangler pattern for gradual transition, 2) API gateway for routing, 3) Shared database initially, then decompose. Estimated timeline is 6-8 months with current team size.",
];

export function ChatDialog({ open, onOpenChange, initialLink }: ChatDialogProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [link, setLink] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [responseIndex, setResponseIndex] = useState(0);

  useEffect(() => {
    if (initialLink) {
      setLink(initialLink);
    }
  }, [initialLink]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response with demo data
    setTimeout(() => {
      const response = demoResponses[responseIndex % demoResponses.length];
      const assistantMessage: Message = {
        role: "assistant",
        content: response,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setResponseIndex((prev) => prev + 1);
      setIsLoading(false);
    }, 1200);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[600px] flex flex-col">
        <DialogHeader>
          <DialogTitle>Chat with Documentation</DialogTitle>
        </DialogHeader>
        <div className="mb-4">
          <label className="text-sm font-medium text-muted-foreground">
            Scope to folder (optional)
          </label>
          <input
            type="text"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://docs.example.com/folder-path"
            className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring"
            data-testid="input-chat-link"
          />
        </div>
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
              Start a conversation to get AI-powered assistance
            </div>
          ) : (
            messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                  data-testid={`message-${message.role}-${index}`}
                >
                  {message.content}
                </div>
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted text-foreground rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <div className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse" />
                  <div className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse [animation-delay:0.2s]" />
                  <div className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse [animation-delay:0.4s]" />
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask a question..."
            className="flex-1 h-10 rounded-md border border-border bg-background px-3 text-sm focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring"
            data-testid="input-chat-message"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            data-testid="button-send-message"
          >
            Send
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
