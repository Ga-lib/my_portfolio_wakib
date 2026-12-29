"use client";
import { useEffect, useState } from "react";

const RETRY_MS = 3000;
const SLOW_AFTER_MS = 90_000;
const WAKE_AGAIN_MS = 20_000;

type Props = { id: string; liveUrl: string; servers: string[] };

export default function DemoStarter({ id, liveUrl, servers }: Props) {
  const [state, setState] = useState<"starting" | "ready" | "slow">("starting");

  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    let wokenAt = 0;
    const startedAt = Date.now();

    // Sleeping servers only start for a request that comes from the visitor's browser, not for the
    // status check, which our own server sends. The answers are not readable here and not needed.
    function wake() {
      wokenAt = Date.now();
      for (const server of servers) fetch(server, { mode: "no-cors", cache: "no-store" }).catch(() => {});
    }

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
      if (Date.now() - wokenAt > WAKE_AGAIN_MS) wake();
      if (Date.now() - startedAt > SLOW_AFTER_MS) setState("slow");
      timer = setTimeout(check, RETRY_MS);
    }

    wake();
    check();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [id, liveUrl, servers]);

  return (
    <>
      <p role="status" className="text-gray-300 text-sm leading-relaxed min-h-12">
        {state === "starting" &&
          "Starting the demo. It runs on a free server that sleeps when nobody is using it, so this can take a minute or two. It opens by itself, or you can open it now and wait there."}
        {state === "ready" && "Ready. Opening the demo now."}
        {state === "slow" && "This is taking longer than usual. Please open the demo yourself. The host may ask you to confirm that you are a person."}
      </p>
      <div className="h-1 mt-4 rounded-full bg-gray-800 overflow-hidden" aria-hidden="true">
        <div
          className={`h-full rounded-full bg-teal-500 ${state === "ready" ? "w-full" : "w-1/3 animate-pulse motion-reduce:animate-none"}`}
        />
      </div>
      {/* Always shown: the host sometimes checks for bots before it starts a server, and only a real visit can pass that. */}
      <a
        href={liveUrl}
        className={`block mt-5 py-3 text-center text-sm font-semibold rounded-xl border transition-colors ${
          state === "starting"
            ? "border-teal-600 text-teal-300 hover:bg-teal-950"
            : "border-teal-600 bg-teal-600 hover:bg-teal-500 text-white"
        }`}
      >
        Open the demo
      </a>
    </>
  );
}
