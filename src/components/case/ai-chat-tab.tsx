"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { ChatMessage } from "@/lib/types";

interface AIChatTabProps {
  initialMessages?: ChatMessage[];
}

export function AIChatTab({ initialMessages = [] }: AIChatTabProps) {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(
    initialMessages.length > 0 ? initialMessages : [
      {
        id: "1",
        content: "Hello, I'm your AI assistant for this case. I can help you analyze documents, find insights, and answer questions about the case details. What would you like to know?",
        isUser: false,
        timestamp: new Date()
      }
    ]
  );
  const [chatInput, setChatInput] = useState("");

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: chatInput,
      isUser: true,
      timestamp: new Date()
    };

    const aiResponse: ChatMessage = {
      id: (Date.now() + 1).toString(),
      content: `I understand you're asking about "${chatInput}". Based on the case documents and evidence, I can provide insights about this topic. This is a simulated response for the UI demonstration.`,
      isUser: false,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage, aiResponse]);
    setChatInput("");
  };

  return (
    <Card className="h-96">
      <CardHeader>
        <CardTitle>AI Assistant</CardTitle>
        <CardDescription>
          Ask questions about your case and get AI-powered insights
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {chatMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.isUser
                    ? "bg-amber-500 text-slate-900"
                    : "bg-slate-200 text-slate-900"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
        </div>
        <div className="flex space-x-2">
          <Textarea
            placeholder="Ask Foltrigg"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            className="flex-1"
            rows={1}
          />
          <Button onClick={handleSendMessage}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}