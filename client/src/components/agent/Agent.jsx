import "./Agent.css";
import { useAgentChat } from "./hooks/useAgentChat";
import { BotIcon, SendIcon, CloseIcon } from "../../icons/AgentIcons";

const TypingIndicator = () => (
  <div className="agent-message agent-message--bot">
    <div className="agent-bubble agent-bubble--bot">
      <span className="agent-typing">
        <span />
        <span />
        <span />
      </span>
    </div>
  </div>
);

const Message = ({ msg }) => {
  const side = msg.role === "assistant" ? "bot" : "user";
  return (
    <div className={`agent-message agent-message--${side}`}>
      {side === "bot" && (
        <div className="agent-avatar">
          <BotIcon />
        </div>
      )}
      <div className={`agent-bubble agent-bubble--${side}`}>
        <p dir="auto">{msg.content}</p>
        <span className="agent-time">{msg.time}</span>
      </div>
    </div>
  );
};

export default function Agent() {
  const {
    isAvailable,
    isOpen,
    toggleOpen,
    close,
    messages,
    input,
    handleInputChange,
    canSend,
    isLoading,
    hasUnread,
    bottomRef,
    inputRef,
    handleSubmit,
    handleKey,
  } = useAgentChat();

  if (!isAvailable) return null;

  return (
    <>
      {/* Chat Panel */}
      <div
        className={`agent-panel ${isOpen ? "agent-panel--open" : ""}`}
        role="dialog"
        aria-label="AI Agent"
      >
        <div className="agent-panel-header">
          <div className="agent-header-info">
            <div className="agent-header-avatar">
              <BotIcon />
              <span className="agent-status-dot" />
            </div>
            <div>
              <p className="agent-header-name">Garage770 Agent</p>
              <p className="agent-header-sub">מוכן לסייע</p>
            </div>
          </div>
          <button className="agent-close-btn" onClick={close} aria-label="סגור">
            <CloseIcon />
          </button>
        </div>

        <div className="agent-messages" aria-live="polite">
          {messages.map((msg) => (
            <Message key={msg.id} msg={msg} />
          ))}
          {isLoading && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        <form className="agent-input-area" onSubmit={handleSubmit}>
          <textarea
            ref={inputRef}
            className="agent-input"
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKey}
            placeholder="כתוב הודעה..."
            rows={1}
            disabled={isLoading}
          />
          <button type="submit" className="agent-send-btn" disabled={!canSend} aria-label="שלח">
            <SendIcon />
          </button>
        </form>
      </div>

      {/* Floating Button */}
      <button
        className={`agent-fab ${isOpen ? "agent-fab--active" : ""}`}
        onClick={toggleOpen}
        aria-label={isOpen ? "סגור סוכן" : "פתח סוכן AI"}
      >
        {isOpen ? <CloseIcon /> : <BotIcon />}
        {hasUnread && !isOpen && (
          <span className="agent-fab-badge" aria-label="הודעה חדשה מהסוכן" role="status" />
        )}
      </button>
    </>
  );
}
