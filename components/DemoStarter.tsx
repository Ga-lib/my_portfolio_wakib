"use client";
import { useEffect, useState } from "react";

const RETRY_MS = 3000;
const SLOW_AFTER_MS = 90_000;

export default function DemoStarter({ id, liveUrl }: { id: string; liveUrl: string }) {
  const [state, setState] = useState<"starting" | "ready" | "slow">("starting");

  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    const startedAt = Date.now();

    async function check() {
      let ready = false;
      try {
        const response = await fetch(`/demo/${id}/status`, { cache: "no-store" });
        ready = response.ok && (await response.json()).ready;
      } catch {
        // No connection for a moment. The next check tries again.
      }
      if (stopped) return;
      if (ready) {
        setState("ready");
        window.location.replace(liveUrl);
        return;
      }
      if (Date.now() - startedAt > SLOW_AFTER_MS) setState("slow");
      timer = setTimeout(check, RETRY_MS);
    }

    check();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [id, liveUrl]);

  return (
    <>
      <p role="status" className="text-gray-300 text-sm leading-relaxed min-h-12">
        {state === "starting" &&
          "Starting the demo. It runs on a free server that sleeps when nobody is using it, so this can take a minute or two. It opens by itself."}
        {state === "ready" && "Ready. Opening the demo now."}
        {state === "slow" && "This is taking longer than usual. The page keeps trying, or you can open the demo yourself."}
      </p>
      <div className="h-1 mt-4 rounded-full bg-gray-800 overflow-hidden" aria-hidden="true">
        <div
          className={`h-full rounded-full bg-teal-500 ${state === "ready" ? "w-full" : "w-1/3 animate-pulse motion-reduce:animate-none"}`}
        />
      </div>
      {state !== "starting" && (
        <a
          href={liveUrl}
          className="block mt-5 py-3 text-center bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold rounded-xl transition-colors"
        >
          Open the demo
        </a>
      )}
      <noscript>
        <a href={liveUrl} className="block mt-5 text-teal-400 underline">Open the demo</a>
      </noscript>
    </>
  );
}
