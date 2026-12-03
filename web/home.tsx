import { useState } from "react";
import { createRoot } from "react-dom/client";
import { ConnectHelp, Dialog } from "./connect";

function Home() {
  const [showConnect, setShowConnect] = useState(false);
  return (
    <main className="home">
      <h1>Trips</h1>
      <p>Compare places to stay with your group: a table, a map, photos, votes and comments.</p>
      <button type="button" className="btn" onClick={() => setShowConnect(true)}>
        Use with AI Agent
      </button>
      <p className="muted">There are no accounts. Keep your trip links: they can't be recovered.</p>
      {showConnect && (
        <Dialog title="Use Trips with an AI agent" onClose={() => setShowConnect(false)}>
          <ConnectHelp mcpUrl={`${location.origin}/mcp`}>
            <p>
              Then ask it to create a trip, e.g.{" "}
              <em>"Create a trip for our Algarve week, 6 people, and add these Airbnb links…"</em> It replies with the
              trip's link; share it with your group.
            </p>
          </ConnectHelp>
        </Dialog>
      )}
    </main>
  );
}

const root = document.getElementById("root");
if (root) createRoot(root).render(<Home />);
