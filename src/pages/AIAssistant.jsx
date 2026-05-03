import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, Loader2 } from "lucide-react";
import { aiSuggestions } from "../data/mockData";
import { useTheme } from "../context/ThemeContext";

export default function AIAssistant() {
  const { isDark } = useTheme();
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I'm your NexusAI assistant. Ask me anything about your dashboard data, users, revenue, or product strategy.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, { role: "user", content: userMsg }],
        }),
      });

      const data = await res.json();
      const reply = data?.content?.[0]?.text || data?.reply || "Sorry, I couldn't process that.";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Connection error. Please check your API setup." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="animate-fade-in mb-4">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl brand-gradient flex items-center justify-center glow-purple">
            <Bot size={18} className="text-white" />
          </div>
          <div>
            <h2 className={`font-display font-700 text-xl ${isDark ? "text-white" : "text-slate-800"}`}>
              AI Assistant
            </h2>
            <p className={`text-xs flex items-center gap-1 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block animate-pulse" />
              Powered by DeepSeek
            </p>
          </div>
        </div>
      </div>

      {/* Chat area */}
      <div className={`flex-1 overflow-y-auto scrollbar-hide rounded-2xl p-4 space-y-4 ${
        isDark ? "bg-dark-card border border-dark-border" : "glass-light"
      }`}>
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-3 animate-slide-up ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            style={{ animationDelay: `${i * 30}ms`, opacity: 0, animationFillMode: "forwards" }}
          >
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              msg.role === "assistant"
                ? "brand-gradient glow-purple"
                : isDark ? "bg-dark-border" : "bg-light-border"
            }`}>
              {msg.role === "assistant"
                ? <Bot size={14} className="text-white" />
                : <User size={14} className={isDark ? "text-slate-400" : "text-slate-500"} />
              }
            </div>

            {/* Bubble */}
            <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed font-body ${
              msg.role === "assistant"
                ? isDark ? "bg-dark-hover text-slate-200 rounded-tl-none" : "bg-white text-slate-700 rounded-tl-none shadow-sm"
                : "brand-gradient text-white rounded-tr-none"
            }`}>
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full brand-gradient flex items-center justify-center flex-shrink-0">
              <Bot size={14} className="text-white" />
            </div>
            <div className={`px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-2 ${
              isDark ? "bg-dark-hover" : "bg-white shadow-sm"
            }`}>
              <Loader2 size={14} className="animate-spin text-brand-purple" />
              <span className={`text-sm ${isDark ? "text-slate-500" : "text-slate-400"}`}>Thinking...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div className="mt-3 flex gap-2 flex-wrap">
          {aiSuggestions.slice(0, 3).map((s, i) => (
            <button
              key={i}
              onClick={() => sendMessage(s)}
              className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-all hover:-translate-y-0.5 ${
                isDark
                  ? "border-dark-border text-slate-400 hover:border-brand-purple/50 hover:text-brand-purpleLight bg-dark-card"
                  : "border-light-border text-slate-500 hover:border-brand-purple/30 hover:text-brand-purple bg-white"
              }`}
            >
              <Sparkles size={10} />
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className={`mt-3 flex gap-2 p-2 rounded-2xl ${
        isDark ? "bg-dark-card border border-dark-border" : "glass-light"
      }`}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask anything about your data..."
          className={`flex-1 bg-transparent text-sm outline-none px-2 font-body ${
            isDark ? "text-slate-200 placeholder:text-slate-600" : "text-slate-700 placeholder:text-slate-400"
          }`}
        />
        <button
          onClick={() => sendMessage()}
          disabled={!input.trim() || loading}
          className={`p-2.5 rounded-xl transition-all ${
            input.trim() && !loading
              ? "brand-gradient text-white glow-purple hover:opacity-90"
              : isDark ? "bg-dark-border text-slate-600" : "bg-light-border text-slate-400"
          }`}
        >
          <Send size={15} />
        </button>
      </div>
    </div>
  );
}
