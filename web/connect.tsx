import { type ReactNode, useEffect, useState } from "react";

export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="overlay">
      <button type="button" className="backdrop" onClick={onClose} aria-label="Close" tabIndex={-1} />
      <div className="dialog" role="dialog" aria-modal="true" aria-label={title}>
        <div className="dialog-head">
          <h2>{title}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn"
      onClick={() =>
        navigator.clipboard.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        })
      }
    >
      {done ? "Copied" : label}
    </button>
  );
}

/**
 * How to connect an AI agent to this server, shared by the home and trip pages. `children` is the
 * per-page follow-up step (create a trip from the home page, use an existing trip's link on it).
 */
export function ConnectHelp({ mcpUrl, children }: { mcpUrl: string; children?: ReactNode }) {
  return (
    <>
      <div className="agents">
        <h3>Claude</h3>
        <p>
          Open <b>Settings → Connectors → Add custom connector</b> and enter:
        </p>
        <div className="copy-row">
          <code>{mcpUrl}</code>
          <CopyButton text={mcpUrl} label="Copy" />
        </div>
        <h3>ChatGPT</h3>
        <p>
          Open <b>Settings → Apps &amp; Connectors</b>, enable <b>Developer mode</b> under Advanced settings, then
          choose <b>Create</b> and enter:
        </p>
        <div className="copy-row">
          <code>{mcpUrl}</code>
          <CopyButton text={mcpUrl} label="Copy" />
        </div>
        <h3>Any MCP client</h3>
        <p>Add this URL as a remote MCP server (streamable HTTP):</p>
        <div className="copy-row">
          <code>{mcpUrl}</code>
          <CopyButton text={mcpUrl} label="Copy" />
        </div>
      </div>
      {children}
    </>
  );
}
