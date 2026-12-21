import { useState, useRef, useEffect } from "react";
import axios from "../../../axiosConfig.js";
import { useAuthStore } from "../../../stores/authStore";

const makeBotIntro = () => ({
  id: "intro",
  role: "assistant",
  content:
    "שלום! אני הסוכן החכם של Garage770 🔧\nאני יכול לעזור לך עם מידע על תורים, לקוחות, רכבים ועוד.\nכיצד אוכל לסייע לך היום?",
  timestamp: new Date(),
});

const makeMessage = (role, content) => ({
  id: `${Date.now()}-${Math.random()}`,
  role,
  content,
  timestamp: new Date(),
});

const formatTime = (date) =>
  date.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" });

/**
 * Chat panel state for the AI agent. The agent API requires a logged-in user, so the
 * panel is only available after login, and the conversation restarts when the user changes.
 */
export function useAgentChat() {
  const userId = useAuthStore((s) => s.user?._id);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => [makeBotIntro()]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  // Read inside the async send, where the `isOpen` captured at call time may be stale
  const isOpenRef = useRef(isOpen);

  useEffect(() => {
    setMessages([makeBotIntro()]);
    setIsOpen(false);
    setHasUnread(false);
  }, [userId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    isOpenRef.current = isOpen;
    if (!isOpen) return;
    setHasUnread(false);
    const id = setTimeout(() => inputRef.current?.focus(), 300);
    return () => clearTimeout(id);
  }, [isOpen]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    setMessages((prev) => [...prev, makeMessage("user", text)]);
    setInput("");
    setIsLoading(true);

    try {
      const { data } = await axios.post("/agent/chat", { message: text, history: messages });
      const reply = data.reply || "מצטער, לא הצלחתי לקבל תשובה.";
      setMessages((prev) => [...prev, makeMessage("assistant", reply)]);
      if (!isOpenRef.current) setHasUnread(true);
    } catch {
      setMessages((prev) => [...prev, makeMessage("assistant", "אירעה שגיאה. נסה שוב.")]);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isAvailable: Boolean(userId),
    isOpen,
    toggleOpen: () => setIsOpen((v) => !v),
    close: () => setIsOpen(false),
    messages: messages.map((m) => ({ ...m, time: formatTime(m.timestamp) })),
    input,
    handleInputChange: (e) => setInput(e.target.value),
    canSend: Boolean(input.trim()) && !isLoading,
    isLoading,
    hasUnread,
    bottomRef,
    inputRef,
    handleSubmit: (e) => {
      e.preventDefault();
      sendMessage();
    },
    // Enter sends, Shift+Enter adds a new line
    handleKey: (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    },
  };
}
