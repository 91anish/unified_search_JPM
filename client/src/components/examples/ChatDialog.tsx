import { useState } from "react";
import { ChatDialog as ChatDialogComponent } from "../ChatDialog";
import { Button } from "../ui/button";

export default function ChatDialog() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Chat</Button>
      <ChatDialogComponent open={open} onOpenChange={setOpen} />
    </div>
  );
}
