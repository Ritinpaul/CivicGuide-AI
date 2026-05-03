"use client";

import React, { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "ai";
  content: string;
  timestamp: Date;
}

interface AIPanelProps {
  stepContext: string;
  stepTitle: string;
}

const QUICK_CHIPS = [
  "What ID do I need?",
  "Am I eligible to vote?",
  "How long does it take?",
  "Can I vote by mail?",
];

export default function AIPanel({ stepContext, stepTitle }: AIPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  // On mount, send the step context prompt automatically
  useEffect(() => {
    if (!initialized) {
      setInitialized(true);
      sendMessage(stepContext, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sendMessage = async (text: string, isSystemInit = false) => {
    if (!text.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    if (!isSystemInit) {
      setMessages((prev) => [...prev, userMessage]);
    }

    setInput("");
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: text }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(
          errData?.error || `Request failed with status ${response.status}`
        );
      }

      // Handle streaming response
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error("No response stream available");
      }

      let aiContent = "";
      const aiMessage: Message = {
        role: "ai",
        content: "",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        aiContent += chunk;

        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...aiMessage,
            content: aiContent,
          };
          return updated;
        });
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
    if (e.key === "Escape") {
      setInput("");
      inputRef.current?.blur();
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setError(null);
    setInitialized(false);
  };

  const handleChipClick = (chip: string) => {
    sendMessage(chip);
  };

  return (
    <div
      className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden animate-slide-up shadow-sm"
      role="region"
      aria-label={`AI Assistant for ${stepTitle}`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-base" aria-hidden="true">
              🗳️
            </span>
          </div>
          <div>
            <p className="text-white font-semibold text-sm">CivicGuide AI</p>
            <p className="text-white/70 text-xs">
              Answering questions about: {stepTitle}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full bg-green-400"
            aria-label="AI assistant is online"
            title="AI Online"
          />
          <button
            onClick={handleClearChat}
            className="text-white/60 hover:text-white text-xs transition-colors bg-white/10 hover:bg-white/20 px-2 py-1 rounded-lg"
            aria-label="Clear chat history"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Messages Container */}
      <div
        ref={chatContainerRef}
        className="overflow-y-auto max-h-64 p-4 space-y-3 scroll-smooth"
        role="log"
        aria-label="Chat messages"
        aria-live="polite"
        aria-atomic="false"
        aria-relevant="additions"
      >
        {messages.length === 0 && !loading && (
          <div className="text-center text-gray-400 text-sm py-4">
            <span className="text-2xl mb-2 block" aria-hidden="true">
              💬
            </span>
            <p>Ask me anything about {stepTitle}</p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
          >
            {msg.role === "ai" && (
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center mr-2 mt-0.5">
                <span className="text-sm" aria-hidden="true">
                  🗳️
                </span>
              </div>
            )}
            <div
              className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "chat-bubble-user"
                  : "chat-bubble-ai border border-gray-200"
              }`}
              aria-label={
                msg.role === "user"
                  ? `You said: ${msg.content}`
                  : `CivicGuide AI said: ${msg.content}`
              }
            >
              {msg.role === "ai" && (
                <p className="text-xs font-semibold text-primary-600 mb-1">
                  🗳️ CivicGuide AI
                </p>
              )}
              <p className="whitespace-pre-wrap">{msg.content}</p>
              <p
                className={`text-xs mt-1.5 ${
                  msg.role === "user" ? "text-white/60" : "text-gray-400"
                }`}
                aria-label={`Sent at ${msg.timestamp.toLocaleTimeString()}`}
              >
                {msg.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {loading && (
          <div
            className="flex justify-start animate-fade-in"
            role="status"
            aria-label="AI is typing a response"
          >
            <div className="flex-shrink-0 w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center mr-2 mt-0.5">
              <span className="text-sm" aria-hidden="true">
                🗳️
              </span>
            </div>
            <div className="chat-bubble-ai border border-gray-200 px-4 py-3">
              <p className="text-xs font-semibold text-primary-600 mb-1.5">
                🗳️ CivicGuide AI
              </p>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div
            className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-700 text-sm"
            role="alert"
            aria-live="assertive"
          >
            <span aria-hidden="true">⚠️</span> {error} — Please try again.
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick chips */}
      <div className="px-4 pb-2 flex flex-wrap gap-2" role="group" aria-label="Quick question suggestions">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            onClick={() => handleChipClick(chip)}
            disabled={loading}
            className="text-xs bg-white text-primary-600 border border-primary-200 hover:bg-primary-50 hover:border-primary-400 rounded-full px-3 py-1.5 transition-all disabled:opacity-40 disabled:cursor-not-allowed font-medium"
            aria-label={`Quick question: ${chip}`}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="p-4 pt-2 border-t border-gray-200 bg-white">
        <form
          onSubmit={handleSubmit}
          className="flex gap-2"
          role="form"
          aria-label="Send a message to CivicGuide AI"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Ask about ${stepTitle}...`}
            disabled={loading}
            maxLength={500}
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent disabled:opacity-50 transition-all"
            aria-label={`Type your question about ${stepTitle}. Press Enter to send, Escape to clear.`}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-primary-500 hover:bg-primary-600 text-white rounded-xl px-4 py-2.5 font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 shadow-sm"
            aria-label="Send message to CivicGuide AI"
          >
            <span className="hidden sm:inline">Send</span>
            <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="text-xs text-gray-400 mt-2 text-center" role="note">
          Press <kbd className="bg-gray-100 px-1 rounded text-gray-500">Enter</kbd> to send •{" "}
          <kbd className="bg-gray-100 px-1 rounded text-gray-500">Esc</kbd> to clear •
          CivicGuide AI is nonpartisan
        </p>
      </div>
    </div>
  );
}
