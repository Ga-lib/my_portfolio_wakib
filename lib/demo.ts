import { projects, type Project } from "@/data/portfolio";

// Free servers sleep when nobody uses them and need about a minute to start.
// Demos listed here also have a separate API that has to be awake.
const extraServers: Record<string, string> = {
  bizpilot: "https://bizpilot-api-mjyi.onrender.com/health",
  "ai-data-analyst": "https://ai-data-analyst-api-i6ln.onrender.com/health",
  "restaurant-ordering": "https://restaurant-ordering-system-2oyl.onrender.com/",
  "cv-genius": "https://cv-checking-platform.onrender.com/",
};

/** The addresses that must answer before the demo can be used. Empty when the demo never sleeps. */
export function demoServers(project: Project): string[] {
  return [project.liveUrl, extraServers[project.id]].filter(
    (url): url is string => !!url && new URL(url).hostname.endsWith(".onrender.com"),
  );
}

/** Demos that sleep open through a page that waits for them. Others open directly. */
export function demoHref(project: Project): string | undefined {
  return demoServers(project).length ? `/demo/${project.id}` : project.liveUrl;
}

export const sleepingDemos = projects.filter((project) => demoServers(project).length);
