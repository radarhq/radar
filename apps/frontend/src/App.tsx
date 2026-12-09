
import { useState } from "react";
import {
  MessageSquare,
  Terminal,
  Workflow,
  Folder,
  Plus,
  Settings,
  PanelLeftClose,
  Send,
  Search,
  X,
  ChevronRight,
  FileCode,
} from "lucide-react";

type Workspace = "chat" | "terminal" | "workflow";

function App() {
  const [workspace, setWorkspace] = useState<Workspace>("chat");
  const [terminals, setTerminals] = useState(["Terminal 1"]);
  const [activeTerminal, setActiveTerminal] = useState("Terminal 1");

  const addTerminal = () => {
    const name = `Terminal ${terminals.length + 1}`;
    setTerminals([...terminals, name]);
    setActiveTerminal(name);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#09090b] text-zinc-200">

      {/* Workspace switcher */}
      <aside className="flex w-[64px] shrink-0 flex-col items-center border-r border-white/10 py-4">
        <div className="mb-12 text-2xl font-bold text-white">
          ◉
        </div>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => setWorkspace("chat")}
            title="Chat"
            className={`rounded-lg p-3 ${workspace === "chat" ? "bg-white/10 text-white" : "text-zinc-500 hover:bg-white/5"}`}
          >
            <MessageSquare size={21} />
          </button>

          <button
            onClick={() => setWorkspace("terminal")}
            title="Terminals"
            className={`rounded-lg p-3 ${workspace === "terminal" ? "bg-white/10 text-white" : "text-zinc-500 hover:bg-white/5"}`}
          >
            <Terminal size={21} />
          </button>

          <button
            onClick={() => setWorkspace("workflow")}
            title="Workflows"
            className={`rounded-lg p-3 ${workspace === "workflow" ? "bg-white/10 text-white" : "text-zinc-500 hover:bg-white/5"}`}
          >
            <Workflow size={21} />
          </button>
        </div>

        <div className="mt-auto">
          <button className="rounded-lg p-3 text-zinc-500 hover:bg-white/5">
            <Settings size={21} />
          </button>
        </div>
      </aside>

      {/* Main workspace */}
      <main className="flex min-w-0 flex-1 flex-col">

        {/* Top bar */}
        <header className="flex h-12 shrink-0 items-center justify-between border-b border-white/10 px-5">
          <span className="text-sm font-medium text-zinc-300">
            {workspace === "chat" && "Chats"}
            {workspace === "terminal" && "Terminals"}
            {workspace === "workflow" && "Workflow Editor"}
          </span>

          <div className="flex items-center gap-3 text-zinc-500">
            <span className="text-xs">Radar</span>
          </div>
        </header>

        {/* Chat workspace */}
        {workspace === "chat" && (
          <div className="flex min-h-0 flex-1">

            {/* Chat list */}
            <section className="flex w-[230px] shrink-0 flex-col border-r border-white/10">
              <div className="flex items-center justify-between p-4">
                <span className="text-sm font-medium">Conversations</span>
                <button className="text-zinc-500 hover:text-white">
                  <Plus size={17} />
                </button>
              </div>

              <div className="px-3">
                <div className="flex items-center gap-2 rounded-md bg-white/5 px-3 py-2">
                  <Search size={15} className="text-zinc-500" />
                  <input
                    placeholder="Search chats..."
                    className="w-full bg-transparent text-xs outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 space-y-1 px-2">
                {["Build authentication", "Fix API bugs", "Refactor database"].map((chat, i) => (
                  <button
                    key={chat}
                    className={`w-full rounded-md px-3 py-3 text-left text-xs ${
                      i === 0 ? "bg-white/10 text-white" : "text-zinc-500 hover:bg-white/5"
                    }`}
                  >
                    {chat}
                  </button>
                ))}
              </div>
            </section>

            {/* Chat area */}
            <section className="relative flex min-w-0 flex-1 flex-col">
              <div className="flex h-12 items-center border-b border-white/10 px-5">
                <span className="text-sm">Build authentication</span>
                <span className="ml-3 rounded bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-400">
                  Ready
                </span>
              </div>

              <div className="flex flex-1 items-center justify-center">
                <div className="w-full max-w-xl px-6">
                  <div className="mb-8 text-center">
                    <h1 className="text-3xl font-semibold tracking-tight text-white">
                      What are we building?
                    </h1>
                    <p className="mt-2 text-sm text-zinc-500">
                      Give Radar a task. Let your agents handle the work.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#111113] p-4 shadow-xl">
                    <textarea
                      placeholder="Describe what you want to build..."
                      className="min-h-24 w-full resize-none bg-transparent text-sm outline-none placeholder:text-zinc-600"
                    />

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-600">
                        AI Agent
                      </span>
                      <button className="rounded-lg bg-white p-2 text-black hover:bg-zinc-200">
                        <Send size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Project explorer */}
            <aside className="flex w-[220px] shrink-0 flex-col border-l border-white/10">
              <div className="flex items-center justify-between p-4">
                <span className="text-sm font-medium">Explorer</span>
                <Folder size={16} className="text-zinc-500" />
              </div>

              <div className="px-4 text-xs text-zinc-500">
                No project opened
              </div>

              <div className="mt-4 border-t border-white/10 p-4">
                <p className="text-xs text-zinc-600">
                  Open a project to view its files and folders.
                </p>
              </div>
            </aside>
          </div>
        )}

        {/* Terminal workspace */}
        {workspace === "terminal" && (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex h-11 items-center gap-2 border-b border-white/10 px-3">
              {terminals.map((terminal) => (
                <button
                  key={terminal}
                  onClick={() => setActiveTerminal(terminal)}
                  className={`flex items-center gap-2 rounded px-3 py-2 text-xs ${
                    activeTerminal === terminal
                      ? "bg-white/10 text-white"
                      : "text-zinc-500 hover:bg-white/5"
                  }`}
                >
                  {terminal}
                  <X size={12} />
                </button>
              ))}

              <button onClick={addTerminal} className="p-2 text-zinc-500 hover:text-white">
                <Plus size={16} />
              </button>
            </div>

            <div className="flex flex-1 flex-col bg-[#09090b] p-5 font-mono text-sm">
              <p className="text-emerald-400">radar ~</p>
              <p className="mt-2 text-zinc-500">
                Terminal workspace ready.
              </p>
              <p className="mt-2 text-zinc-500">
                Actual shell integration will be added next.
              </p>
              <p className="mt-3 animate-pulse text-white">_</p>
            </div>
          </div>
        )}

        {/* Workflow workspace */}
        {workspace === "workflow" && (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex h-12 items-center justify-between border-b border-white/10 px-5">
              <span className="text-sm">Untitled Workflow</span>
              <button className="rounded-md bg-white px-3 py-2 text-xs font-medium text-black">
                Run Workflow
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center bg-[#0c0c0e]">
              <div className="text-center">
                <Workflow size={40} className="mx-auto mb-4 text-zinc-700" />
                <h2 className="text-lg font-medium text-zinc-300">
                  Workflow Editor
                </h2>
                <p className="mt-2 text-sm text-zinc-600">
                  Create and connect your agent workflows.
                </p>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
