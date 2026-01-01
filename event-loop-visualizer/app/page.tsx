import CodeEditor from "@/components/Editor";
import Controls from "@/components/Controls";
import CallStack from "@/components/CallStack";
import Queues from "@/components/Queues";
import Logs from "@/components/Logs";
import EventLoopSpinner from "@/components/EventLoopSpinner";

export default function Home() {
  return (
    <main className="h-screen w-screen bg-[#0f172a] text-slate-100 p-4 flex flex-col items-center">
      <header className="mb-4 text-center shrink-0">
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
          JS Event Loop Visualizer
        </h1>
      </header>

      <div className="flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">

        {/* Left Column: Code Editor (33%) */}
        <div className="lg:col-span-4 h-full flex flex-col min-h-0">
          <CodeEditor />
        </div>

        {/* Right Column: Runtime Simulation (66%) */}
        <div className="lg:col-span-8 flex flex-col gap-4 h-full min-h-0">
          {/* 1. Controls & Narrative */}
          <Controls />

          {/* 2. The Machine (Diagram Layout) */}
          <div className="flex-1 min-h-0 grid grid-rows-[1fr_auto] gap-4">

            <div className="glass-panel rounded-xl p-4 grid grid-cols-12 gap-4">
              {/* Left: Call Stack */}
              <div className="col-span-4 flex flex-col min-h-0">
                <CallStack />
              </div>

              {/* Center: The Loop */}
              <div className="col-span-4 flex items-center justify-center border-x border-slate-700/50 bg-slate-900/20 rounded-lg">
                <EventLoopSpinner />
              </div>

              {/* Right: Queues */}
              <div className="col-span-4 flex flex-col h-full overflow-hidden min-h-0">
                <Queues />
              </div>
            </div>

            {/* 3. Output Console */}
            <div className="h-[25%] min-h-[150px]">
              <Logs />
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}