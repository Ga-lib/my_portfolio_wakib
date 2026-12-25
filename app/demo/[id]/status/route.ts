import { demoServers, sleepingDemos } from "@/lib/demo";

export const maxDuration = 15;

async function isAwake(url: string) {
  try {
    const response = await fetch(url, { cache: "no-store", redirect: "manual", signal: AbortSignal.timeout(8000) });
    await response.body?.cancel();
    return response.status < 500 && response.status !== 429;
  } catch {
    return false; // still starting
  }
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = sleepingDemos.find((item) => item.id === id);
  if (!project) return Response.json({ error: "Unknown demo" }, { status: 404 });

  const awake = await Promise.all(demoServers(project).map(isAwake));
  return Response.json({ ready: awake.every(Boolean) }, { headers: { "Cache-Control": "no-store" } });
}
