import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DemoStarter from "@/components/DemoStarter";
import { demoServers, sleepingDemos } from "@/lib/demo";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return sleepingDemos.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = sleepingDemos.find((item) => item.id === id);
  return { title: `Starting ${project?.title ?? "demo"}`, robots: { index: false } };
}

export default async function DemoPage({ params }: Props) {
  const { id } = await params;
  const project = sleepingDemos.find((item) => item.id === id);
  if (!project?.liveUrl) notFound();

  return (
    <main className="min-h-screen hero-bg grid-pattern flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        {project.imageUrl && (
          <div className="relative aspect-video">
            <Image src={project.imageUrl} alt="" fill sizes="512px" className="object-cover" priority />
          </div>
        )}
        <div className="p-6">
          <h1 className="text-xl font-bold text-white mb-4">{project.title}</h1>
          <DemoStarter id={project.id} liveUrl={project.liveUrl} servers={demoServers(project)} />
          <div className="flex gap-5 mt-6 pt-4 border-t border-gray-800 text-sm">
            {project.githubUrl && (
              <a href={project.githubUrl} className="text-gray-400 hover:text-teal-400 transition-colors">Read the code</a>
            )}
            <Link href="/#projects" className="text-gray-400 hover:text-teal-400 transition-colors">All projects</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
